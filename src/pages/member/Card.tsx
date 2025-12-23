import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, ArrowLeft, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MemberCard() {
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
      month: 'short',
    });
  };

  const benefits = [
    'Exclusive member discounts',
    'Priority booking access',
    'Special event invitations',
    'Partner hotel deals',
  ];

  return (
    <Layout>
      <div className="min-h-[80vh] py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <Link
            to="/member/dashboard"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Your Membership Card
            </h1>
            <p className="text-muted-foreground">
              Show this card at partner locations to redeem your benefits.
            </p>
          </div>

          {/* Virtual Card */}
          <Card className="mb-8 overflow-hidden shadow-xl">
            <div className="bg-gradient-to-br from-primary via-deep-sea to-primary p-8 text-white">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold mb-1">Shelly Beach</h2>
                  <p className="text-white/80 text-sm">Member Card</p>
                </div>
                <Badge className="bg-sand text-deep-sea border-0 font-semibold">
                  Gold Member
                </Badge>
              </div>

              <div className="flex items-end justify-between">
                <div className="space-y-4">
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Member Name</p>
                    <p className="text-xl font-bold">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Member ID</p>
                    <p className="font-mono text-lg tracking-wider">{user.membershipNumber}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Member Since</p>
                    <p className="text-sm">{formatDate(user.joinedDate)}</p>
                  </div>
                </div>

                {/* QR Code Placeholder */}
                <div className="bg-white p-3 rounded-lg">
                  <div className="w-24 h-24 bg-muted rounded flex items-center justify-center">
                    <QrCode className="h-16 w-16 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-6 bg-card">
              <h3 className="font-semibold text-foreground mb-3">Member Benefits</h3>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => window.print()}>
              Print Card
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            The QR code will be generated when connected to a backend service.
          </p>
        </div>
      </div>
    </Layout>
  );
}
