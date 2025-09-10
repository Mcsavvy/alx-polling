import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Create and Participate in{" "}
            <span className="text-indigo-600">Polls</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Engage your audience, gather insights, and make data-driven decisions 
            with our modern polling platform.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/polls/create">
              <Button size="lg" className="text-lg px-8">
                Create Poll
              </Button>
            </Link>
            <Link href="/polls">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Browse Polls
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose PollApp?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Easy Creation</CardTitle>
              <CardDescription>
                Create polls in minutes with our intuitive interface
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Simple forms, multiple choice options, and instant publishing 
                make poll creation effortless.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Real-time Results</CardTitle>
              <CardDescription>
                See votes and results update in real-time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Watch your poll results come in live with beautiful charts 
                and visualizations.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Secure & Reliable</CardTitle>
              <CardDescription>
                Built with security and reliability in mind
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Your data is safe with us. We use industry-standard security 
                practices to protect your information.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-indigo-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users creating and participating in polls
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Sign Up Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-indigo-600">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
