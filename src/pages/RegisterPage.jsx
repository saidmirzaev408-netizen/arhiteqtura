import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import AuthShell, { GoogleIcon } from '../components/AuthShell';
import { loginWithGoogle, registerUser } from '../utils/auth';

export default function RegisterPage() {
  usePageMeta(
    'Create Account',
    'Register for OBSIDIAN Architecture Studio to design 2D/3D architectural blueprints and save your projects.'
  );

  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the studio terms to continue.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = registerUser({ fullName, email, password });
      setLoading(false);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      navigate('/');
    }, 450);
  };

  const handleGoogleSignUp = () => {
    loginWithGoogle();
    navigate('/');
  };

  return (
    <AuthShell
      title="Create your OBSIDIAN Studio Account."
      subtitle="Join our architectural platform to sketch custom floor plans, explore 3D models, and collaborate with our studio."
    >
      {/* SIGN UP WITH GOOGLE */}
      <button
        type="button"
        onClick={handleGoogleSignUp}
        className="flex w-full items-center justify-center gap-3 bg-ivory py-3.5 text-xs font-semibold uppercase tracking-wideplus text-obsidian transition-colors duration-300 hover:bg-ivory-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <GoogleIcon />
        <span>Sign up with Google</span>
      </button>

      {/* OR Divider */}
      <div className="my-5 flex items-center gap-4">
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

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="register-name"
            className="mb-1.5 block text-xs font-medium text-ivory-soft"
          >
            Full Name<span className="ml-0.5 text-red-400">*</span>
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alexander Voss"
            className="w-full border border-obsidian-border bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/50 transition-colors focus:border-gold focus:outline-none"
          />
        </div>

        {/* Work Email */}
        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-xs font-medium text-ivory-soft"
          >
            Work Email<span className="ml-0.5 text-red-400">*</span>
          </label>
          <input
            id="register-email"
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
            htmlFor="register-password"
            className="mb-1.5 block text-xs font-medium text-ivory-soft"
          >
            Password<span className="ml-0.5 text-red-400">*</span>
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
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
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="register-confirm"
            className="mb-1.5 block text-xs font-medium text-ivory-soft"
          >
            Confirm Password<span className="ml-0.5 text-red-400">*</span>
          </label>
          <div className="relative">
            <input
              id="register-confirm"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              className="w-full border border-obsidian-border bg-obsidian/90 py-3 pl-4 pr-11 text-sm text-ivory placeholder:text-ivory-muted/50 transition-colors focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory-muted transition-colors hover:text-gold"
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Terms Checkbox */}
        <label className="flex cursor-pointer select-none items-center gap-2.5 pt-1">
          <button
            type="button"
            role="checkbox"
            aria-checked={agreeTerms}
            onClick={() => setAgreeTerms((a) => !a)}
            className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
              agreeTerms
                ? 'border-gold bg-gold text-obsidian'
                : 'border-obsidian-border bg-obsidian text-transparent'
            }`}
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </button>
          <span className="text-xs text-ivory-muted">
            I agree to OBSIDIAN Studio Terms & Privacy Policy
          </span>
        </label>

        {/* CREATE ACCOUNT CTA */}
        <button
          type="submit"
          disabled={loading}
          className="btn-gold w-full py-3.5 text-xs font-semibold tracking-editorial disabled:opacity-70"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      {/* Bottom Login Link */}
      <div className="mt-5 text-center">
        <Link
          to="/login"
          className="inline-block text-xs font-medium uppercase tracking-editorial text-ivory-soft transition-colors hover:text-gold"
        >
          Already Have an Account? Sign In
        </Link>
      </div>
    </AuthShell>
  );
}

