import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Mail, User as UserIcon, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { auth, googleProvider } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile, signInWithRedirect } from 'firebase/auth';

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleSignup = async () => {
    setIsLoading(true);
    try {
      // Use redirect flow for Google signup
      await signInWithRedirect(auth, googleProvider);
      // Redirect will take over; result handled in Login.tsx getRedirectResult
    } catch (error) {
      console.error('Google signup error:', error);
      toast({
        title: "Signup Failed",
        description: "There was an error signing up with Google. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (fullName) {
        await updateProfile(userCredential.user, { displayName: fullName });
      }

      // Store user
      const user = userCredential.user;
      localStorage.setItem('user', JSON.stringify({
        id: user.uid,
        email: user.email,
        full_name: user.displayName,
        photo_url: user.photoURL
      }));

      toast({
        title: "Welcome to SAFAR AI!",
        description: "Your account has been created successfully.",
      });
      navigate('/');
    } catch (error: unknown) {
      console.error('Email signup error:', error);
      // Map common Firebase Auth errors to friendly messages
      const code: string | undefined = error?.code;
      let description = error?.message || 'Please try again.';

      if (code === 'auth/operation-not-allowed') {
        description = 'Email/password accounts are disabled for this project. Enable the Email/Password sign-in method in your Firebase Console under Authentication → Sign-in method.';
      } else if (code === 'auth/email-already-in-use') {
        description = 'This email is already in use. Try signing in or use a different email.';
      } else if (code === 'auth/invalid-email') {
        description = 'The email address is not valid. Please check and try again.';
      } else if (code === 'auth/weak-password') {
        description = 'The password is too weak. Use at least 6 characters.';
      }

      toast({
        title: "Signup Failed",
        description,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <MapPin className="h-10 w-10 text-blue-600" />
            <span className="text-3xl font-bold text-gray-900">SAFAR AI</span>
          </Link>
          <p className="text-gray-600 mt-2">Start Your Journey Today</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
            <CardDescription>
              Join thousands of travelers exploring India with AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleEmailSignup} className="space-y-4">
              <Input
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg">
                {isLoading ? 'Creating account...' : 'Create account'}
              </Button>
            </form>

            <div className="flex items-center my-2">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="px-4 text-gray-500">or</div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <Button 
              onClick={handleGoogleSignup}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
            >
              {isLoading ? 'Creating account...' : 'Sign up with Google'}
            </Button>

            <div className="text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Link to="/" className="text-gray-500 hover:text-gray-700">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;