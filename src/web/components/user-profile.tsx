import { useEffect, useState } from 'react';
import { api, errorMessage } from '../lib/api';
import { Button, Notice } from './ui';

interface UserProfileData {
  id: string;
  name: string;
  email: string;
  subscribed: boolean;
  subscriptionPlan: string;
  subscribedAt: string | null;
  createdAt: string;
}

export function UserProfile() {
  const [user, setUser] = useState<UserProfileData | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    void api<{ user: UserProfileData | null }>('/api/auth/profile')
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, []);

  async function toggleSubscription() {
    if (!user || busy) return;
    setBusy(true);
    setError('');
    try {
      const nextSubscribed = !user.subscribed;
      const data = await api<{ user: UserProfileData }>('/api/auth/subscribe', {
        method: 'POST',
        body: JSON.stringify({
          subscribed: nextSubscribed,
          plan: nextSubscribed ? 'pro' : 'free',
        }),
      });
      setUser(data.user);
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusy(false);
    }
  }

  async function deleteProfile() {
    if (!user || busy) return;
    setBusy(true);
    setError('');
    try {
      await api<{ ok: boolean }>('/api/auth/profile', { method: 'DELETE' });
      window.location.href = '/';
    } catch (cause) {
      setError(errorMessage(cause));
      setBusy(false);
    }
  }

  if (user === undefined) {
    return (
      <section className="account-region" aria-label="User profile">
        <p className="field-hint">Loading profile…</p>
      </section>
    );
  }

  if (user === null) {
    return (
      <section className="account-region" aria-label="User profile">
        <div className="account-preference-row">
          <span>Profile</span>
        </div>
        <p className="field-hint">
          Sign in with an ieAnod email account to manage your profile, subscription, or delete your
          account.
        </p>
      </section>
    );
  }

  return (
    <section className="account-region" aria-label="User profile">
      {error && <Notice>{error}</Notice>}
      <div className="account-preference-row">
        <div>
          <div style={{ fontWeight: 600 }}>{user.name}</div>
          <div className="field-hint" style={{ marginTop: 2 }}>
            {user.email} · {user.subscribed ? 'Subscribed (Pro)' : 'Free plan'}
          </div>
        </div>
        <Button
          variant={user.subscribed ? 'outline' : 'default'}
          size="sm"
          disabled={busy}
          onClick={() => void toggleSubscription()}
        >
          {user.subscribed ? 'Cancel subscription' : 'Subscribe'}
        </Button>
      </div>
      <div className="account-preference-row" style={{ marginTop: 12 }}>
        <span className="field-hint">
          {confirmDelete
            ? 'Permanently delete your profile and sign out?'
            : 'Remove your profile record from ieAnod.'}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          {confirmDelete ? (
            <>
              <Button
                variant="outline"
                size="sm"
                disabled={busy}
                onClick={() => setConfirmDelete(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                disabled={busy}
                onClick={() => void deleteProfile()}
              >
                {busy ? 'Deleting…' : 'Confirm delete'}
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={() => setConfirmDelete(true)}
            >
              Delete profile
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
