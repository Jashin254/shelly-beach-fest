import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  CreditCard, 
  Gift, 
  Calendar, 
  Star,
  ArrowRight,
  Percent,
  AlertCircle
} from 'lucide-react';

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (!user) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const offers = [
    { id: 1, title: '20% off Snorkeling Tours', expires: '2024-02-28', used: false },
    { id: 2, title: 'Free Kayak Rental (1 hour)', expires: '2024-03-15', used: false },
    { id: 3, title: '15% off Beach Resort Stay', expires: '2024-04-30', used: true },
  ];

  return (
    <Layout>
      <div className="min-h-[80vh] py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground">
              Manage your membership and discover exclusive offers.
            </p>
          </div>

          {/* Email Verification Warning */}
          {!user.emailVerified && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-amber-800">Verify your email</p>
                <p className="text-sm text-amber-700">
                  Please verify your email to access all member benefits.{' '}
                  <Link to="/auth/verify-email" className="underline font-medium">
                    Verify now
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Percent className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">3</p>
                    <p className="text-sm text-muted-foreground">Active Offers</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-coral/10 to-coral/5 border-coral/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral/20 rounded-full flex items-center justify-center">
                    <Gift className="h-6 w-6 text-coral" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">1</p>
                    <p className="text-sm text-muted-foreground">Discounts Redeemed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-deep-sea/10 to-deep-sea/5 border-deep-sea/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-deep-sea/20 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-deep-sea" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">Gold</p>
                    <p className="text-sm text-muted-foreground">Member Status</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Active Offers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-primary" />
                    Your Active Offers
                  </CardTitle>
                  <CardDescription>
                    Exclusive discounts available with your membership
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {offers.map((offer) => (
                      <div
                        key={offer.id}
                        className={`flex items-center justify-between p-4 rounded-xl border ${
                          offer.used ? 'bg-muted/50 opacity-60' : 'bg-background'
                        }`}
                      >
                        <div>
                          <p className="font-medium text-foreground">{offer.title}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Expires {formatDate(offer.expires)}
                          </p>
                        </div>
                        {offer.used ? (
                          <Badge variant="secondary">Used</Badge>
                        ) : (
                          <Button size="sm">
                            Redeem
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Link to="/activities">
                      <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                        <Calendar className="h-6 w-6" />
                        <span>Browse Activities</span>
                      </Button>
                    </Link>
                    <Link to="/member/profile">
                      <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                        <User className="h-6 w-6" />
                        <span>Edit Profile</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Member Card Preview */}
              <Card className="bg-gradient-to-br from-primary via-deep-sea to-primary overflow-hidden">
                <CardContent className="pt-6 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <p className="font-display text-lg font-semibold">Shelly Beach</p>
                    <CreditCard className="h-6 w-6" />
                  </div>
                  <p className="text-xl font-bold mb-1">{user.name}</p>
                  <p className="text-sm text-white/80 mb-4">{user.membershipNumber}</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-white/60">Member Since</p>
                      <p className="text-sm">{formatDate(user.joinedDate)}</p>
                    </div>
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-0">
                      Gold
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Link to="/member/card">
                <Button variant="outline" className="w-full">
                  <CreditCard className="mr-2 h-4 w-4" />
                  View Full Card
                </Button>
              </Link>

              {/* Account Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Account Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Email</span>
                    <span className="text-foreground truncate ml-2">{user.email}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Member ID</span>
                    <span className="text-foreground">{user.membershipNumber}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant="outline" className="text-primary border-primary">
                      {user.emailVerified ? 'Verified' : 'Pending'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
