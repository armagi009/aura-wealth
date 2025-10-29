import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Sparkles, Target, GitCommitHorizontal, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';
const features = [
  {
    icon: Target,
    title: 'The Goal Fabric',
    description: "Weave your life's ambitions—from a sabbatical to a startup—into a tangible financial strategy.",
  },
  {
    icon: GitCommitHorizontal,
    title: 'The Goal Bridge',
    description: 'Visually connect every dollar of your portfolio to a specific life goal, making your investments meaningful.',
  },
  {
    icon: BarChart,
    title: 'The "Why" Behind the "What"',
    description: 'Receive plain-English justifications for every recommendation, tied directly to your unique profile.',
  },
];
export function HomePage() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-2 text-2xl font-bold font-display">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              Aura Wealth
            </div>
            <Button asChild>
              <Link to="/onboarding">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <main className="bg-white text-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-24 md:py-32 lg:py-40 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold font-display text-gray-900 leading-tight">
                Stop Investing.
                <br />
                <span className="text-teal-500">Start Building Your Life.</span>
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
                Aura is the first wealth platform that designs a portfolio around your unique life goals, not just market benchmarks. Finally, a plan as personal as your ambitions.
              </p>
              <div className="mt-10">
                <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow" asChild>
                  <Link to="/onboarding">Create Your Hyper-Personalized Plan</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Features Section */}
        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-24 lg:py-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">A financial plan that feels like you.</h2>
                <p className="mt-4 text-lg text-muted-foreground">Generic advice is for generic goals. Yours are not.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Card className="text-center h-full shadow-sm hover:shadow-xl transition-shadow duration-300">
                      <CardHeader className="items-center">
                        <div className="w-14 h-14 rounded-xl bg-teal-100 flex items-center justify-center mb-4">
                          <feature.icon className="w-8 h-8 text-teal-600" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Social Proof */}
        <div className="py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-2xl font-medium text-gray-900">
              "71% of investors feel their financial advice is generic and not tailored to their specific goals."
            </p>
            <p className="mt-4 text-muted-foreground">— Schwab Survey</p>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p>&copy; {new Date().getFullYear()} Aura Wealth. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2">Built with ❤️ at Cloudflare</p>
        </div>
      </footer>
    </>
  );
}