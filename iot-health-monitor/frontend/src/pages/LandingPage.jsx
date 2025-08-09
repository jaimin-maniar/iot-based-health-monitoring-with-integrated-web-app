import { useState } from "react";
import {
  Heart,
  Activity,
  BarChart2,
  Shield,
  Clock,
  Smartphone,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-indigo-600 opacity-10 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-10 px-6 lg:px-8 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center">
            <Heart className="w-8 h-8 text-fuchsia-500" />
            <span className="ml-2 text-xl font-bold">HealthPulse</span>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#features"
              className="hover:text-fuchsia-300 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-fuchsia-300 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className="hover:text-fuchsia-300 transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="hover:text-fuchsia-300 transition-colors"
            >
              Contact
            </a>
            <a
              href="/dashboard"
              className="hover:text-fuchsia-300 transition-colors"
            >
              Dashboard
            </a>
            <button className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-fuchsia-500/20 transition-all">
              Get Started
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-16 left-0 right-0 bg-zinc-800 border-t border-zinc-700 py-4">
            <div className="flex flex-col space-y-4 px-6">
              <a
                href="#features"
                className="hover:text-fuchsia-300 transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="hover:text-fuchsia-300 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#testimonials"
                className="hover:text-fuchsia-300 transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="hover:text-fuchsia-300 transition-colors"
              >
                Contact
              </a>
              <a
                href="/dashboard"
                className="hover:text-fuchsia-300 transition-colors"
              >
                Dashboard
              </a>
              <button className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 px-6 py-2 rounded-full font-medium w-full">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-8 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 to-indigo-600 mb-6">
              Monitor Your Health in Real-time
            </h1>
            <p className="text-lg lg:text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
              Our IoT-powered health monitoring system provides continuous
              tracking of vital signs, medication adherence, and activity levels
              for better health management.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/dashboard"
                className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 px-8 py-3 rounded-full font-medium text-lg hover:bg-zinc-700 transition-all flex items-center justify-center"
              >
                Go To Dashboard
              </a>
            </div>
          </div>
          {/* Hero Image */}
          <div className="mt-16 flex justify-center">
            <div className="relative w-full max-w-4xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-500 to-indigo-600 rounded-2xl blur opacity-30"></div>
              <div className="relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="text-lg sm:text-xl font-medium">
                    Access your health metrics anytime, anywhere
                  </p>
                  <p className="text-zinc-300">Dashboard preview shown here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 lg:px-8 py-20 bg-zinc-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Advanced IoT Features
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-fuchsia-500 to-indigo-600 mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-12 h-12 text-fuchsia-500" />,
                title: "Real-time Monitoring",
                description:
                  "Continuously track vital signs and receive instant alerts when parameters exceed safe thresholds.",
              },
              {
                icon: <Smartphone className="w-12 h-12 text-indigo-500" />,
                title: "Mobile Access",
                description:
                  "Access your health data anytime, anywhere through our secure mobile application.",
              },
              {
                icon: <Shield className="w-12 h-12 text-fuchsia-500" />,
                title: "Data Security",
                description:
                  "End-to-end encryption ensures your sensitive health information remains private and secure.",
              },
              {
                icon: <Activity className="w-12 h-12 text-indigo-500" />,
                title: "Trend Analysis",
                description:
                  "AI-powered analytics identify patterns and provide insights to improve your health outcomes.",
              },
              {
                icon: <Clock className="w-12 h-12 text-fuchsia-500" />,
                title: "Medication Reminders",
                description:
                  "Never miss a dose with customizable alerts and medication adherence tracking.",
              },
              {
                icon: <BarChart2 className="w-12 h-12 text-indigo-500" />,
                title: "Health Reports",
                description:
                  "Generate comprehensive reports to share with healthcare providers for better care coordination.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-800/50 p-8 rounded-xl hover:bg-zinc-800 transition-all group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">How It Works</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-fuchsia-500 to-indigo-600 mx-auto mt-4"></div>
            <p className="text-lg text-zinc-300 mt-6 max-w-2xl mx-auto">
              Our system combines cutting-edge IoT technology with user-friendly
              interfaces to provide comprehensive health monitoring.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Connect Devices",
                description:
                  "Set up your IoT sensors and wearables with our simple plug-and-play system.",
              },
              {
                step: "02",
                title: "Monitor Health",
                description:
                  "Our system continuously collects and analyzes your vital signs and health metrics.",
              },
              {
                step: "03",
                title: "Access Insights",
                description:
                  "View your personalized health dashboard and receive actionable recommendations.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="px-6 lg:px-8 py-20 bg-zinc-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              What Our Users Say
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-fuchsia-500 to-indigo-600 mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "This IoT system has revolutionized how I manage my chronic condition. The real-time alerts have been life-changing.",
                name: "Sarah Johnson",
                title: "Patient with Diabetes",
              },
              {
                quote:
                  "As a healthcare provider, I can now monitor my patients remotely and intervene before issues become serious emergencies.",
                name: "Dr. Mark Thompson",
                title: "Cardiologist",
              },
              {
                quote:
                  "The medication reminders and adherence tracking have helped my father maintain his independence while giving me peace of mind.",
                name: "Michael Chen",
                title: "Caregiver",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-zinc-800/50 p-8 rounded-xl">
                <div className="text-fuchsia-500 text-4xl font-serif mb-4">
                  "
                </div>
                <p className="text-zinc-300 mb-6">{testimonial.quote}</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-zinc-400 text-sm">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
