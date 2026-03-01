import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Rexo</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Sign In</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Amplify Your Telegram
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Manage your Telegram channels like a pro. Schedule posts, track analytics, 
            and monetize your community - all from one dashboard.
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg">Start Free Trial</Button>
            <Button variant="outline" size="lg">Watch Demo</Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>📅 Smart Scheduling</CardTitle>
              <CardDescription>
                Schedule posts in advance with calendar view. Never miss the perfect posting time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Bulk upload via CSV</li>
                <li>• Best time recommendations</li>
                <li>• Recurring posts support</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📊 Analytics Dashboard</CardTitle>
              <CardDescription>
                Track growth, engagement, and performance metrics in real-time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Subscriber growth charts</li>
                <li>• Post performance tracking</li>
                <li>• Engagement rate analysis</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>💰 Monetization</CardTitle>
              <CardDescription>
                Turn your channel into a revenue stream with paid memberships.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Automated payment tracking</li>
                <li>• Member management</li>
                <li>• Multiple payment options</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-20 bg-blue-600 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to grow your Telegram channel?
          </h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Join 1000+ creators using Rexo to manage their communities
          </p>
          <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
            Get Started Free
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            © 2026 Rexo. Built with Next.js + Telegram Bot API
          </div>
        </div>
      </footer>
    </main>
  );
}
