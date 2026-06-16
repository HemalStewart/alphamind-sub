'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FcGoogle } from 'react-icons/fc';
import { AiFillApple } from 'react-icons/ai';
import { FiMail, FiShield, FiX } from 'react-icons/fi';

type Step = 'email' | 'code';

export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleRequestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch('/api/auth/request-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send verification code.');
      }

      setStep('code');
      setMessage('A verification code was sent to your email.');
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Unable to send verification code.',
      );
    } finally {
      setPending(false);
    }
  }

  async function handleVerifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to verify code.');
      }

      setMessage('Login successful. Redirecting...');
      router.replace('/courses');
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Unable to verify code.',
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#f7b900] text-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(247,185,0,0.18) 0%, rgba(247,185,0,0.06) 35%, rgba(22,22,22,0.18) 100%), url('/images/login-hero.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'left center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#f7b900]/20 via-transparent to-black/20" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:justify-end lg:px-16">
        <div className="w-full max-w-[560px] rounded-[28px] border border-white/8 bg-[#2f3136]/92 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-8 lg:mr-8 lg:p-10">
          <div className="mb-8 flex justify-center">
            <button
              type="button"
              aria-label="Close sign in modal"
              className="text-white/85 transition hover:text-white"
            >
              <FiX className="text-[34px] stroke-[1.75]" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-[396px]">
            <h1 className="mb-3 text-center text-[2rem] font-medium tracking-[-0.03em] text-white sm:text-[2.25rem]">
              Sign in to Alphamind
            </h1>
            <p className="mb-8 text-center text-sm text-white/60">
              Start with email. We&apos;ll send a one-time login code by SMTP.
            </p>

            <div className="space-y-4">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-white/90 px-5 py-3 text-[1rem] font-semibold text-black/55"
                disabled
              >
                <FcGoogle className="text-[1.35rem]" />
                <span>Google coming later</span>
              </button>

              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-white/90 px-5 py-3 text-[1rem] font-semibold text-black/55"
                disabled
              >
                <AiFillApple className="text-[1.45rem]" />
                <span>Apple coming later</span>
              </button>
            </div>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/12" />
              <span className="text-sm font-medium text-white/60">or</span>
              <div className="h-px flex-1 bg-white/12" />
            </div>

            {step === 'email' ? (
              <form className="space-y-5" onSubmit={handleRequestCode}>
                <label className="block">
                  <span className="mb-2 inline-flex items-center gap-2 text-sm text-white/65">
                    <FiMail />
                    Email address
                  </span>
                  <input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-white/7 bg-[#35373d] px-5 py-4 text-[1rem] text-white placeholder:text-white/28 focus:border-white/20 focus:outline-none"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={pending}
                  className="w-full rounded-full bg-white px-5 py-3 text-[1rem] font-semibold text-black transition duration-200 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {pending ? 'Sending code...' : 'Send login code'}
                </button>
              </form>
            ) : (
              <form className="space-y-5" onSubmit={handleVerifyCode}>
                <label className="block">
                  <span className="mb-2 inline-flex items-center gap-2 text-sm text-white/65">
                    <FiShield />
                    Verification code
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="6-digit code"
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full rounded-xl border border-white/7 bg-[#35373d] px-5 py-4 text-[1rem] tracking-[0.35em] text-white placeholder:tracking-normal placeholder:text-white/28 focus:border-white/20 focus:outline-none"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={pending}
                  className="w-full rounded-full bg-white px-5 py-3 text-[1rem] font-semibold text-black transition duration-200 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {pending ? 'Verifying...' : 'Verify and continue'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCode('');
                    setStep('email');
                    setError('');
                    setMessage('');
                  }}
                  className="w-full rounded-full border border-white/10 px-5 py-3 text-[1rem] font-medium text-white transition duration-200 hover:bg-white/5"
                >
                  Change email
                </button>
              </form>
            )}

            {message ? (
              <p className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                {message}
              </p>
            ) : null}

            {error ? (
              <p className="mt-5 rounded-2xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </p>
            ) : null}

            <p className="mt-12 text-center text-sm text-white/40 sm:text-[0.95rem]">
              SMTP login is enabled through the Laravel backend.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
