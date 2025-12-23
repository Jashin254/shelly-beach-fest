import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { getActivityById, activities } from "@/data/activities";
import { Clock, Check, ArrowLeft, MapPin, Share2 } from "lucide-react";
import ActivityCard from "@/components/ActivityCard";

const ActivityDetail = () => {
  const { id } = useParams<{ id: string }>();
  const activity = id ? getActivityById(id) : undefined;

  if (!activity) {
    return <Navigate to="/activities" replace />;
  }

  const relatedActivities = activities
    .filter((a) => a.category === activity.category && a.id !== activity.id)
    .slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-20">
        <div className="h-64 sm:h-80 lg:h-96 relative overflow-hidden">
          <img
            src={activity.image}
            alt={`${activity.title} at Shelly Beach`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/70 to-transparent" />
        </div>

        {/* Back button */}
        <div className="absolute top-24 left-4 sm:left-8">
          <Link
            to="/activities"
            className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm text-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-card transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Activities
          </Link>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background -mt-16 sm:-mt-24 relative z-10">
        <div className="container-beach px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Main Card */}
            <div className="card-beach mb-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {activity.category}
                  </span>
                  <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                    {activity.title}
                  </h1>
                </div>
                <button
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Share this activity"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{activity.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Shelly Beach, Mombasa</span>
                </div>
                <div className="font-display font-bold text-2xl text-foreground ml-auto">
                  {activity.price}
                </div>
              </div>

              {/* Description */}
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-foreground leading-relaxed">
                  {activity.fullDescription}
                </p>
              </div>

              {/* Highlights */}
              <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
                <h2 className="font-display font-semibold text-xl text-foreground mb-4">
                  What&apos;s Included
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activity.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </span>
                      <span className="text-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-accent flex-1 text-center">
                  Book Now
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary flex-1 text-center"
                >
                  Ask a Question
                </Link>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card-beach mb-8">
              <h2 className="font-display font-semibold text-xl text-foreground mb-4">
                Location
              </h2>
              <div className="bg-secondary rounded-xl h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">
                    Map showing Shelly Beach, Mombasa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Activities */}
      {relatedActivities.length > 0 && (
        <section className="section-padding bg-secondary/50">
          <div className="container-beach px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-8">
              Similar Activities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedActivities.map((related) => (
                <ActivityCard key={related.id} {...related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ActivityDetail;
