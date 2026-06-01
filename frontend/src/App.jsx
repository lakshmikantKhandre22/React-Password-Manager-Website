import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import PasswordForm from './components/PasswordForm';
import PasswordTable from './components/PasswordTable';
import PasswordGenerator from './components/PasswordGenerator';
import Toast from './components/Toast';
import { Shield, Loader2, Key, ShieldCheck, Activity, AlertTriangle, ShieldAlert } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);           // { id, username } or null
  const [authChecked, setAuthChecked] = useState(false); // prevent flash of login screen
  const [passwords, setPasswords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [showGenerator, setShowGenerator] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    website: '',
    username: '',
    password: '',
  });

  const showToastMessage = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeToast = () => setToast(null);

  // ─── On mount: check if there's an existing session ──────────────────────
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        // No active session, user must log in
      } finally {
        setAuthChecked(true);
      }
    };
    checkSession();
  }, []);

  // ─── Fetch passwords after user is authenticated ──────────────────────────
  useEffect(() => {
    if (user) {
      fetchPasswords();
    } else {
      setPasswords([]);
    }
  }, [user]);

  const fetchPasswords = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/passwords`, {
        credentials: 'include',
      });
      if (res.status === 401) {
        setUser(null);
        return;
      }
      if (!res.ok) throw new Error('Failed to fetch passwords');
      const data = await res.json();
      setPasswords(data);
    } catch (error) {
      showToastMessage('Could not connect to secure vault server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const res = await fetch(`${API_BASE_URL}/passwords/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Failed to update credentials');
        const updatedItem = await res.json();
        setPasswords((prev) => prev.map((item) => (item.id === editingId ? updatedItem : item)));
        showToastMessage('Credentials updated successfully!', 'success');
        setIsEditing(false);
        setEditingId(null);
      } else {
        const res = await fetch(`${API_BASE_URL}/passwords`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Failed to save credentials');
        const newItem = await res.json();
        setPasswords((prev) => [newItem, ...prev]);
        showToastMessage('Credentials stored in secure vault!', 'success');
      }
      setFormData({ website: '', username: '', password: '' });
    } catch (error) {
      showToastMessage(error.message || 'Error saving credentials.', 'error');
    }
  };

  const handleEdit = (item) => {
    setFormData({ website: item.website, username: item.username, password: item.password });
    setIsEditing(true);
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormData({ website: '', username: '', password: '' });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/passwords/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete credentials');
      setPasswords((prev) => prev.filter((item) => item.id !== id));
      showToastMessage('Credentials purged from vault.', 'info');
      if (editingId === id) handleCancelEdit();
    } catch (error) {
      showToastMessage('Error deleting credentials.', 'error');
    }
  };

  const handleUseGeneratedPassword = (generatedPassword) => {
    setFormData((prev) => ({ ...prev, password: generatedPassword }));
    showToastMessage('Generated password loaded into form.', 'success');
  };

  // ─── Logout ───────────────────────────────────────────────────────────────
  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      setUser(null);
      setPasswords([]);
      showToastMessage('You have been signed out.', 'info');
    }
  };

  const filteredPasswords = passwords.filter(
    (item) =>
      item.website.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ─── Watchtower Security Metrics Calculations ──────────────────────────────
  const getPasswordStrengthScore = (password) => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const computeVaultStats = () => {
    if (passwords.length === 0) {
      return { healthIndex: 100, weakCount: 0, mediumCount: 0, strongCount: 0 };
    }
    let totalScore = 0;
    let weakCount = 0;
    let mediumCount = 0;
    let strongCount = 0;

    passwords.forEach((item) => {
      const score = getPasswordStrengthScore(item.password);
      totalScore += score;
      if (score <= 2) {
        weakCount++;
      } else if (score <= 5) {
        mediumCount++;
      } else {
        strongCount++;
      }
    });

    const averageScore = totalScore / passwords.length;
    const healthIndex = Math.round((averageScore / 6) * 100);

    return { healthIndex, weakCount, mediumCount, strongCount };
  };

  const { healthIndex, weakCount, strongCount } = computeVaultStats();

  // ─── Loading state while checking session ─────────────────────────────────
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="cosmic-bg" />
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-xs font-medium tracking-wide">Checking session...</p>
        </div>
      </div>
    );
  }

  // ─── Not authenticated: show Auth Page ───────────────────────────────────
  if (!user) {
    return (
      <>
        <AuthPage onAuthSuccess={(userData) => setUser(userData)} />
        {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      </>
    );
  }

  // ─── Authenticated: show Vault ────────────────────────────────────────────
  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      <div className="cosmic-bg" />

      <div>
        <Navbar user={user} onLogout={handleLogout} />

        <main className="max-w-6xl mx-auto px-6 py-8">
          {/* Hero */}
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-none mb-3">
              Your Local{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">
                Security Vault
              </span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base">
              Welcome back, <span className="text-emerald-400 font-semibold">{user.username}</span>. Your credentials are encrypted locally with AES-256 and fully secure.
            </p>

            {/* Vault Watchtower Dashboard Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 max-w-4xl mx-auto text-left">
              {/* Total Logins Card */}
              <div className="glass-card p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Key className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold font-mono text-white tracking-tight">
                    {passwords.length}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    Saved Logins
                  </span>
                </div>
              </div>

              {/* Security Health Score Card */}
              <div className="glass-card p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 ${healthIndex >= 80 ? 'text-emerald-400' : healthIndex >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                  <Activity className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className={`text-2xl font-bold font-mono tracking-tight ${healthIndex >= 80 ? 'text-emerald-400' : healthIndex >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                    {healthIndex}%
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    Vault Health
                  </span>
                </div>
              </div>

              {/* Strong Passwords Card */}
              <div className="glass-card p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold font-mono text-emerald-400 tracking-tight">
                    {strongCount}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    Highly Secure
                  </span>
                </div>
              </div>

              {/* Weak Passwords Warning Card */}
              <div className={`glass-card p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 ${weakCount > 0 ? 'bg-red-500/5 border-red-500/20 shadow-[0_0_15px_-5px_rgba(239,68,68,0.15)] animate-[pulse_3s_infinite]' : 'border-slate-800/80'}`}>
                <div className={`p-3 rounded-xl ${weakCount > 0 ? 'bg-red-500/10 border border-red-500/30 text-red-400' : 'bg-slate-900/60 border border-slate-800 text-slate-500'}`}>
                  {weakCount > 0 ? <AlertTriangle className="w-6 h-6 text-red-400" /> : <ShieldAlert className="w-6 h-6" />}
                </div>
                <div className="flex flex-col">
                  <span className={`text-2xl font-bold font-mono tracking-tight ${weakCount > 0 ? 'text-red-400 animate-pulse' : 'text-slate-300'}`}>
                    {weakCount}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    Weak Logins
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <PasswordForm
            formData={formData}
            onChange={handleInputChange}
            onSubmit={handleFormSubmit}
            onGenerateClick={() => setShowGenerator(true)}
            isEditing={isEditing}
            onCancelEdit={handleCancelEdit}
          />

          {/* Passwords Table */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
              <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
              <p className="text-xs font-medium tracking-wide">Accessing database vault...</p>
            </div>
          ) : (
            <PasswordTable
              passwords={filteredPasswords}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onShowToast={showToastMessage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}
        </main>
      </div>

      <Footer />

      {showGenerator && (
        <PasswordGenerator
          onUsePassword={handleUseGeneratedPassword}
          onClose={() => setShowGenerator(false)}
          onShowToast={showToastMessage}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </div>
  );
}

export default App;
