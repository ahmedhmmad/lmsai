import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/shared/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Users, TrendingUp, Plus, FileText, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default async function TeacherDashboard() {
  const supabase = await createClient();

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect('/auth/login?role=teacher');
  }

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser.id)
    .single();

  if (!user || user.role !== 'teacher') {
    redirect('/auth/login?role=teacher');
  }

  // Fetch teacher's modules
  const { data: modules } = await supabase
    .from('modules')
    .select('*')
    .eq('teacher_id', user.id)
    .order('created_at', { ascending: false });

  // Fetch analytics from the view
  const { data: analytics } = await supabase
    .from('module_analytics')
    .select('*')
    .eq('teacher_id', user.id);

  const totalModules = modules?.length || 0;
  const publishedModules = modules?.filter((m) => m.status === 'published').length || 0;
  const totalStudents =
    analytics?.reduce((sum, m) => sum + (m.total_students || 0), 0) || 0;
  const averageScore =
    analytics?.reduce((sum, m) => sum + (m.average_score || 0), 0) / (analytics?.length || 1) || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.full_name}!
          </h1>
          <p className="text-gray-600">Manage your courses and track student progress</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Total Modules</CardDescription>
                <BookOpen className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalModules}</div>
              <p className="text-sm text-gray-500 mt-1">{publishedModules} published</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Total Students</CardDescription>
                <Users className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalStudents}</div>
              <p className="text-sm text-gray-500 mt-1">Across all modules</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Avg Score</CardDescription>
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {averageScore.toFixed(1)}%
              </div>
              <p className="text-sm text-gray-500 mt-1">Student performance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Completion Rate</CardDescription>
                <CheckCircle className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {analytics && analytics.length > 0
                  ? (
                      (analytics.reduce((sum, m) => sum + (m.completed_count || 0), 0) /
                        totalStudents) *
                      100
                    ).toFixed(0)
                  : 0}
                %
              </div>
              <p className="text-sm text-gray-500 mt-1">Modules completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/teacher/modules/new">
                <Button className="w-full h-20" variant="outline">
                  <div className="flex flex-col items-center gap-2">
                    <Plus className="h-6 w-6" />
                    <span>Create New Module</span>
                  </div>
                </Button>
              </Link>

              <Link href="/teacher/modules">
                <Button className="w-full h-20" variant="outline">
                  <div className="flex flex-col items-center gap-2">
                    <BookOpen className="h-6 w-6" />
                    <span>View All Modules</span>
                  </div>
                </Button>
              </Link>

              <Link href="/teacher/analytics">
                <Button className="w-full h-20" variant="outline">
                  <div className="flex flex-col items-center gap-2">
                    <TrendingUp className="h-6 w-6" />
                    <span>View Analytics</span>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Modules */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Modules</CardTitle>
                <CardDescription>Your latest learning modules</CardDescription>
              </div>
              <Link href="/teacher/modules">
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {modules && modules.length > 0 ? (
              <div className="space-y-4">
                {modules.slice(0, 5).map((module) => (
                  <div
                    key={module.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{module.title}</h3>
                        <p className="text-sm text-gray-500">
                          {module.description || 'No description'}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              module.status === 'published'
                                ? 'bg-green-100 text-green-800'
                                : module.status === 'draft'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {module.status}
                          </span>
                          <span className="text-xs text-gray-500">{module.language}</span>
                        </div>
                      </div>
                    </div>
                    <Link href={`/teacher/modules/${module.id}`}>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No modules yet</h3>
                <p className="text-gray-500 mb-4">
                  Create your first learning module to get started
                </p>
                <Link href="/teacher/modules/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Module
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
