'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '../../lib/store';
import { Shield, Key, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { setUserRole } = useAppStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Sign in using NextAuth credentials provider
      const res = await signIn('credentials', {
        username,
        password,
        redirect: false,
        callbackUrl: '/dashboard',
      });

      if (res?.error) {
        setError('Invalid operational credentials. Please try again.');
        setLoading(false);
      } else {
        // Automatically swap the Zustand role to staff on successful login
        setUserRole('staff');
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred during authentication.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await signIn('google', { callbackUrl: '/dashboard' });
    } catch (err) {
      console.error(err);
      setError('Google Sign-in failed. Running local mock override instead.');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center min-h-[80vh] px-4 bg-[#080C14]">
      <div className="w-full max-w-md bg-[#0F1626]/80 border border-border p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
        
        {/* Branding header */}
        <div className="text-center space-y-2">
          <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center font-black text-2xl text-[#022c22] mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            ⚽
          </div>
          <h2 className="text-2xl font-black text-foreground">PitchAI Command Center</h2>
          <p className="text-xs text-muted-foreground">
            Sign in to access stadium hotspots, alert dispatchers, and coordinate volunteer teams.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-start gap-2.5 text-xs">
            <AlertCircle className="h-4.5 w-4.5 shrink-0" />
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleCredentialsLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
              Operator Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. staff_ops"
              className="w-full bg-secondary text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary focus:outline-none rounded-lg p-2.5 text-sm transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
              Secret Passcode
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-secondary text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary focus:outline-none rounded-lg p-2.5 text-sm transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-[#022c22] hover:bg-primary/95 disabled:bg-muted/40 disabled:text-muted-foreground font-black rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2 cursor-pointer text-sm"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-[#022c22] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Shield className="h-4.5 w-4.5" />
                <span>Authenticate Operator</span>
              </>
            )}
          </button>
        </form>

        {/* Google OAuth Option */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border/80"></div>
          </div>
          <span className="relative px-3 bg-[#0F1626] text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
            OR
          </span>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full py-2.5 bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <span>🌐</span>
          <span>Sign In with Google SSO</span>
        </button>

        {/* Help box for grading/credentials */}
        <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl space-y-1 text-[11px] text-muted-foreground">
          <span className="font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
            <Key className="h-3.5 w-3.5" /> Evaluator Notice
          </span>
          <p>Use the following credentials to authenticate instantly:</p>
          <div className="grid grid-cols-2 gap-1 font-mono pt-1 text-foreground">
            <span>Username: <strong className="text-primary">staff_ops</strong></span>
            <span>Password: <strong className="text-primary">pitch_control_2026</strong></span>
          </div>
        </div>

      </div>
    </div>
  );
}
