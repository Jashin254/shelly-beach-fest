import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Mail, Loader2, CheckCircle } from 'lucide-react';

export default function VerifyEmail() {
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const { user, verifyEmail } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleVerify = async () => {
    setIsLoading(true);
    
    // Demo: simulate email verification
    const { error } = await verifyEmail('demo-token');
    
    if (error) {
      toast({
        title: 'Verification failed',
        description: error,
        variant: 'destructive',
      });
    } else {
      setIsVerified(true);
      toast({
        title: 'Email verified!',
        description: 'Your email has been successfully verified.',
      });
    }
    
    setIsLoading(false);
  };

  const handleContinue = () => {
    navigate('/member/dashboard');
  };

  if (isVerified) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
          <div className="w-full max-w-md">
            <div className="bg-card rounded-2xl shadow-card p-8 border border-border text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-2">
                Email Verified!
              </h1>
              <p className="text-muted-foreground mb-6">
                Your email has been successfully verified. You now have full access to all member benefits.
              </p>
              <Button onClick={handleContinue} className="w-full">
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl shadow-card p-8 border border-border text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              Verify Your Email
            </h1>
            <p className="text-muted-foreground mb-2">
              We've sent a verification email to:
            </p>
            <p className="font-medium text-foreground mb-6">
              {user?.email || 'your email address'}
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Click the link in the email to verify your account. For this demo, click the button below to simulate verification.
            </p>
            
            <Button onClick={handleVerify} className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Email (Demo)'
              )}
            </Button>

            <p className="mt-4 text-sm text-muted-foreground">
              Didn't receive the email?{' '}
              <button className="text-primary hover:underline font-medium">
                Resend verification email
              </button>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
