import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Navbar } from '@/components/shared/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Trophy, TrendingUp, Clock, Search, Play } from 'lucide-react';
import Link from 'next/link';

export default async function StudentDashboard() {
  const supabase = await createClient();

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect('/auth/login?role=student');
  }

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser.id)
    .single();

  if (!user || user.role !== 'student') {
    redirect('/auth/login?role=student');
  }

  // Fetch student's progress
  const { data: progress } = await supabase
    .from('progress')
    .select('*, modules(*)')
    .eq('student_id', user.id);

  // Fetch student's feedback/scores
  const { data: feedback } = await supabase
    .from('feedback')
    .select('*')
    .eq('student_id', user.id)
    .order('created_at', { ascending: false });

  // Fetch available modules
  const { data: availableModules } = await supabase
    .from('modules')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(6);

  const enrolledModules = progress?.length || 0;
  const completedModules = progress?.filter((p) => p.status === 'completed').length || 0;
  const averageScore =
    feedback && feedback.length > 0
      ? feedback.reduce((sum, f) => sum + f.overall_score, 0) / feedback.length
      : 0;
  const inProgressModules = progress?.filter((p) => p.status === 'in_progress').length || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.full_name}!
          </h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Enrolled</CardDescription>
                <BookOpen className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{enrolledModules}</div>
              <p className="text-sm text-gray-500 mt-1">Active modules</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Completed</CardDescription>
                <Trophy className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{completedModules}</div>
              <p className="text-sm text-gray-500 mt-1">
                {enrolledModules > 0
                  ? `${((completedModules / enrolledModules) * 100).toFixed(0)}% completion`
                  : 'Get started!'}
              </p>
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
                {averageScore > 0 ? averageScore.toFixed(1) : '-'}%
              </div>
              <p className="text-sm text-gray-500 mt-1">Overall performance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>In Progress</CardDescription>
                <Clock className="h-4 w-4 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{inProgressModules}</div>
              <p className="text-sm text-gray-500 mt-1">Active learning</p>
            </CardContent>
          </Card>
        </div>

        {/* Continue Learning */}
        {progress && progress.filter((p) => p.status === 'in_progress').length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Continue Learning</CardTitle>
              <CardDescription>Pick up where you left off</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {progress
                  .filter((p) => p.status === 'in_progress')
                  .slice(0, 2)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Play className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {item.modules?.title || 'Module'}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {item.attempts} attempt{item.attempts !== 1 ? 's' : ''}
                            {item.best_score && ` • Best: ${item.best_score}%`}
                          </p>
                        </div>
                      </div>
                      <Link href={`/student/modules/${item.module_id}`}>
                        <Button size="sm">Continue</Button>
                      </Link>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Discover Modules */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Discover Learning Modules</CardTitle>
                <CardDescription>Start learning something new</CardDescription>
              </div>
              <Link href="/student/modules">
                <Button variant="outline" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Browse All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {availableModules && availableModules.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableModules.map((module) => {
                  const userProgress = progress?.find((p) => p.module_id === module.id);
                  return (
                    <div
                      key={module.id}
                      className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition"
                    >
                      <div className="h-32 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-white" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1">{module.title}</h3>
                        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                          {module.description || 'Interactive learning module'}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 uppercase">{module.language}</span>
                          {userProgress ? (
                            <Link href={`/student/modules/${module.id}`}>
                              <Button size="sm" variant="outline">
                                {userProgress.status === 'completed' ? 'Review' : 'Continue'}
                              </Button>
                            </Link>
                          ) : (
                            <Link href={`/student/modules/${module.id}`}>
                              <Button size="sm">Start</Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No modules available</h3>
                <p className="text-gray-500">Check back later for new learning content</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
