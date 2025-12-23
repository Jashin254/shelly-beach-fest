import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import {
  Check,
  Gift,
  Percent,
  CreditCard,
  Star,
  Users,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const benefits = [
  {
    icon: Percent,
    title: "Exclusive Discounts",
    description: "Up to 25% off on activities, hotels, and local experiences",
  },
  {
    icon: Gift,
    title: "Special Offers",
    description: "Access members-only deals and seasonal promotions",
  },
  {
    icon: Star,
    title: "Priority Booking",
    description: "Book popular activities before they fill up",
  },
  {
    icon: CreditCard,
    title: "Digital Member Card",
    description: "Access your benefits instantly with our virtual card",
  },
  {
    icon: Users,
    title: "Community Events",
    description: "Join beach cleanups, sunset parties, and more",
  },
];

const faqs = [
  {
    question: "Is membership really free?",
    answer:
      "Yes! Basic membership is completely free. You can sign up and start enjoying discounts immediately. We also offer a Premium tier for those who want enhanced benefits.",
  },
  {
    question: "How do I use my member discounts?",
    answer:
      "Simply show your digital member card (accessible via your account) at any participating hotel or activity provider. The discount will be applied automatically.",
  },
  {
    question: "Can I share my membership with family?",
    answer:
      "Each membership is individual, but we offer family plans that allow you to add up to 4 family members under one account at a discounted rate.",
  },
  {
    question: "How long does membership last?",
    answer:
      "Free memberships are valid for one year and auto-renew. Premium memberships are billed annually with a 30-day money-back guarantee.",
  },
];

const Join = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 bg-gradient-ocean text-primary-foreground relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute inset-0 opacity-10">
          <svg
            viewBox="0 0 1440 320"
            className="absolute bottom-0 w-full"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,261.3C672,256,768,224,864,208C960,192,1056,192,1152,197.3C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>

        <div className="container-beach px-4 sm:px-6 lg:px-8 relative">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <li>
                <Link to="/" className="hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-primary-foreground font-medium">Join Us</li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-6">
              Become a{" "}
              <span className="relative">
                Member
                <svg
                  className="absolute -bottom-1 left-0 w-full h-3 text-accent/60"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 6C50 0 100 12 150 6C200 0 200 6 200 6"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8">
              Join our community of beach lovers and unlock exclusive discounts, 
              priority bookings, and special experiences at Shelly Beach.
            </p>
            <a
              href="#signup"
              className="btn-accent inline-flex items-center gap-2 shadow-lg"
            >
              Sign Up Free
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-background">
        <div className="container-beach px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Member Benefits
            </h2>
            <p className="text-muted-foreground">
              Enjoy exclusive perks designed to make your Shelly Beach experience 
              even more memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="card-beach text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signup Form */}
      <section id="signup" className="section-padding bg-secondary/50">
        <div className="container-beach px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg mx-auto">
            <div className="card-beach">
              <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
                Create Your Free Account
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Start enjoying member benefits in minutes
              </p>

              <form className="space-y-5">
                {/* Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="input-beach"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="input-beach"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="input-beach"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    minLength={8}
                    className="input-beach"
                    placeholder="Create a password (min. 8 characters)"
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <a href="#" className="text-primary hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-primary hover:underline">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                {/* Submit */}
                <button type="submit" className="btn-accent w-full">
                  Create Account
                </button>

                <p className="text-center text-sm text-muted-foreground">
                  Already a member?{" "}
                  <a href="#" className="text-primary hover:underline font-medium">
                    Sign in
                  </a>
                </p>
              </form>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-6 mt-8 text-muted-foreground">
              {[
                { icon: Check, text: "Free forever" },
                { icon: Check, text: "No credit card" },
                { icon: Check, text: "Instant access" },
              ].map((badge) => (
                <span key={badge.text} className="flex items-center gap-1 text-sm">
                  <badge.icon className="w-4 h-4 text-primary" />
                  {badge.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-background">
        <div className="container-beach px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="card-beach">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between text-left"
                    aria-expanded={openFaq === index}
                  >
                    <h3 className="font-display font-semibold text-foreground pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-muted-foreground mb-4">
                Still have questions?
              </p>
              <Link to="/contact" className="btn-secondary">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Join;
