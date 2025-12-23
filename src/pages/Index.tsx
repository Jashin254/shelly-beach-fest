import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import ActivityCard from "@/components/ActivityCard";
import TestimonialCard from "@/components/TestimonialCard";
import { Link } from "react-router-dom";
import { Compass, Building2, Gift, MessageCircle, ArrowRight } from "lucide-react";
import { activities } from "@/data/activities";

const features = [
  {
    title: "Exciting Activities",
    description: "From snorkeling to sunset cruises, discover unforgettable experiences along our beautiful coastline.",
    icon: Compass,
    href: "/activities",
    variant: "default" as const,
  },
  {
    title: "Partner Hotels",
    description: "Stay at our hand-picked partner hotels and enjoy exclusive member discounts and perks.",
    icon: Building2,
    href: "/activities",
    variant: "default" as const,
  },
  {
    title: "Member Benefits",
    description: "Join our community and unlock special rates, priority bookings, and seasonal offers.",
    icon: Gift,
    href: "/join",
    variant: "accent" as const,
  },
  {
    title: "Get in Touch",
    description: "Have questions? Our friendly team is here to help plan your perfect Shelly Beach experience.",
    icon: MessageCircle,
    href: "/contact",
    variant: "default" as const,
  },
];

const testimonials = [
  {
    quote: "The snorkeling tour was absolutely incredible! The guides were knowledgeable and the coral reefs were breathtaking. Can't wait to come back!",
    author: "Sarah M.",
    role: "Tourist from UK",
  },
  {
    quote: "Being a member has saved us so much on hotels. The sunset dhow cruise was the highlight of our anniversary trip.",
    author: "James & Lucy",
    role: "Members since 2023",
  },
  {
    quote: "I love the beach cleanup initiative. It's wonderful to see a community so dedicated to preserving their beautiful coastline.",
    author: "David K.",
    role: "Environmental Researcher",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="section-padding bg-background">
        <div className="container-beach">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Everything You Need for the Perfect Beach Experience
            </h2>
            <p className="text-muted-foreground">
              Discover activities, accommodations, and exclusive perks that make 
              Shelly Beach your ultimate coastal destination.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Activities Showcase */}
      <section className="section-padding bg-secondary/50">
        <div className="container-beach">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
                Popular Activities
              </h2>
              <p className="text-muted-foreground">
                Handpicked experiences for unforgettable memories
              </p>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              View all activities
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} {...activity} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container-beach relative">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              What Our Visitors Say
            </h2>
            <p className="text-muted-foreground">
              Real stories from travelers who discovered the magic of Shelly Beach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-ocean text-primary-foreground relative overflow-hidden">
        {/* Wave pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            viewBox="0 0 1440 320"
            className="absolute bottom-0 w-full"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,202.7C672,203,768,181,864,181.3C960,181,1056,203,1152,208C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>

        <div className="container-beach relative text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            Ready to Explore Shelly Beach?
          </h2>
          <p className="text-primary-foreground/90 max-w-xl mx-auto mb-8">
            Join our community of beach lovers and unlock exclusive discounts, 
            priority bookings, and special member-only experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/join"
              className="btn-accent shadow-lg hover:shadow-xl"
            >
              Become a Member
            </Link>
            <Link
              to="/contact"
              className="btn-secondary bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/30"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
