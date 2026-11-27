import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import AuthShell, { GoogleIcon } from '../components/AuthShell';
import { loginUser, loginWithGoogle } from '../utils/auth';

export default function LoginPage() {
  usePageMeta(
    'Sign In',
    'Sign in to OBSIDIAN Architecture Studio to access your private blueprints, 3D designs, and project commissions.'
  );

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetNotice, setResetNotice] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = loginUser({ email, password, remember });
      setLoading(false);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      navigate('/');
    }, 450);
  };

  const handleGoogleSignIn = () => {
    loginWithGoogle();
    navigate('/');
  };

  return (
    <AuthShell
      title="Access your Architecture Studio & Blueprints."
      subtitle="Log in to manage your 3D architectural designs, saved floor plans, and private commissions securely."
    >
      {/* SIGN IN WITH GOOGLE */}
      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="flex w-full items-center justify-center gap-3 bg-ivory py-3.5 text-xs font-semibold uppercase tracking-wideplus text-obsidian transition-colors duration-300 hover:bg-ivory-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <GoogleIcon />
        <span>Sign in with Google</span>
      </button>

      {/* OR Divider */}
      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-obsidian-border" />
        <span className="text-[11px] uppercase tracking-editorial text-ivory-muted">OR</span>
        <div className="h-px flex-1 bg-obsidian-border" />
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2 border border-red-400/50 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {resetNotice && (
        <div className="mb-5 border border-gold/50 bg-gold/10 px-3.5 py-2.5 text-xs text-gold-light">
          Password reset instructions have been sent if an account matches your email.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Work Email */}
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-xs font-medium text-ivory-soft"
          >
            Work Email<span className="ml-0.5 text-red-400">*</span>
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@studio.com"
            className="w-full border border-obsidian-border bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/50 transition-colors focus:border-gold focus:outline-none"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="login-password"
            className="mb-2 block text-xs font-medium text-ivory-soft"
          >
            Password<span className="ml-0.5 text-red-400">*</span>
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-obsidian-border bg-obsidian/90 py-3 pl-4 pr-11 text-sm text-ivory placeholder:text-ivory-muted/50 transition-colors focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory-muted transition-colors hover:text-gold"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-2 text-right">
            <button
              type="button"
              onClick={() => setResetNotice(true)}
              className="text-xs text-ivory-muted underline underline-offset-4 transition-colors hover:text-gold"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <label className="flex cursor-pointer select-none items-center gap-2.5">
          <button
            type="button"
            role="checkbox"
            aria-checked={remember}
            onClick={() => setRemember((r) => !r)}
            className={`flex h-4 w-4 items-center justify-center border transition-colors ${
              remember
                ? 'border-gold bg-gold text-obsidian'
                : 'border-obsidian-border bg-obsidian text-transparent'
            }`}
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </button>
          <span className="text-xs text-ivory-soft">Remember me</span>
        </label>

        {/* SIGN IN CTA */}
        <button
          type="submit"
          disabled={loading}
          className="btn-gold w-full py-3.5 text-xs font-semibold tracking-editorial disabled:opacity-70"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      {/* Bottom Register Link */}
      <div className="mt-5 text-center">
        <Link
          to="/register"
          className="inline-block text-xs font-medium uppercase tracking-editorial text-ivory-soft transition-colors hover:text-gold"
        >
          Register Now
        </Link>
      </div>
    </AuthShell>
  );
}

