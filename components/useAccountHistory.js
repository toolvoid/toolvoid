'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

function getAccountEmail(session) {
  return session?.user?.email?.trim().toLowerCase() || null;
}

export default function useAccountHistory(legacyKey) {
  const { data: session, status } = useSession();
  const email = status === 'authenticated' ? getAccountEmail(session) : null;
  const [account, setAccount] = useState(null);
  const [signingOutOf, setSigningOutOf] = useState(null);

  useEffect(() => {
    try {
      localStorage.removeItem(legacyKey);
    } catch {}
  }, [legacyKey]);

  useEffect(() => {
    if (signingOutOf && email !== signingOutOf) setSigningOutOf(null);
  }, [email, signingOutOf]);

  useEffect(() => {
    if (!email) return;

    let active = true;
    async function resolveAccount() {
      // This site's Auth.js setup assigns a new user ID on each Google login.
      // Hash the normalized account email so history can survive signing in again.
      let key = null;
      try {
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email));
        const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
        key = `${legacyKey}:account:${hash}`;
      } catch {}

      if (active) {
        setAccount(previous => previous?.email === email && previous.key === key ? previous : { email, key });
      }
    }
    resolveAccount();
    return () => { active = false; };
  }, [email, legacyKey]);

  const signingOut = Boolean(email && signingOutOf === email);
  const currentAccount = !signingOut && email && account?.email === email ? account : null;
  return {
    account: currentAccount,
    status: signingOut ? 'unauthenticated' : email && !currentAccount ? 'loading' : status,
    onSignOut: () => setSigningOutOf(email),
  };
}

export function readAccountHistory(account) {
  if (!account?.key) return [];
  try {
    const entries = JSON.parse(localStorage.getItem(account.key) || '[]');
    return Array.isArray(entries) ? entries : [];
  } catch {
    return [];
  }
}

export function writeAccountHistory(account, entries) {
  if (!account?.key) return;
  try {
    localStorage.setItem(account.key, JSON.stringify(entries));
  } catch {}
}

export async function isCurrentHistoryAccount(account, signal) {
  if (!account?.key) return false;
  const response = await fetch('/api/auth/session', { cache: 'no-store', signal });
  if (!response.ok) return false;
  return getAccountEmail(await response.json()) === account.email;
}
