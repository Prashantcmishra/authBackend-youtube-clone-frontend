import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getMe, changePassword } from '../api/authApi';
import { AuthContext } from '../context/AuthContext';
import './Profile.css';
import BottomNav from '../components/BottomNav';

function Profile() {
  const { user, logout }            = useContext(AuthContext);
  const navigate                    = useNavigate();

  const [profile,  setProfile]      = useState(null);
  const [loading,  setLoading]      = useState(true);
  const [error,    setError]        = useState('');

  // Change password fields
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passMsg,  setPassMsg]      = useState('');
  const [passErr,  setPassErr]      = useState('');
  const [passLoad, setPassLoad]     = useState(false);

  // If not logged in → redirect to home
  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getMe();
      if (data.success) {
        setProfile(data.user);
      }
    } catch (err) {
      setError('Failed to load profile. Please try again.');
    }
    setLoading(false);
  };

  const handleChangePassword = async () => {
    setPassErr('');
    setPassMsg('');

    // Validate
    if (!oldPassword || !newPassword || !confirmPassword) {
      setPassErr('Please fill all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassErr('New passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      setPassErr('New password must be at least 6 characters');
      return;
    }

    setPassLoad(true);
    try {
      const { data } = await changePassword(oldPassword, newPassword);
      if (data.success) {
        setPassMsg('Password changed successfully!');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPassErr(err.response?.data?.message || 'Failed to change password');
    }
    setPassLoad(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page">
      <Navbar />

      <div className="profile-body">

        {/* Loading */}
        {loading && (
          <div className="profile-skeleton">
            <div className="sk-avatar" />
            <div className="sk-line long"  />
            <div className="sk-line medium" />
            <div className="sk-line short" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="profile-error">
            <p>{error}</p>
            <button onClick={loadProfile}>Try Again</button>
          </div>
        )}

        {/* Profile content */}
        {!loading && !error && profile && (
          <div className="profile-content">

            {/* ── Profile Card ── */}
            <div className="profile-card">

              {/* Avatar */}
              <div className="profile-avatar">
                {profile.name?.charAt(0).toUpperCase()}
              </div>

              <h2 className="profile-name">{profile.name}</h2>
              <p className="profile-email">{profile.email}</p>

              {/* Details */}
              <div className="profile-details">
                <div className="profile-detail-row">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">{profile.name}</span>
                </div>
                <div className="profile-detail-row">
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{profile.email}</span>
                </div>
                <div className="profile-detail-row">
                  <span className="detail-label">Mobile</span>
                  <span className="detail-value">
                    {profile.mobile || 'Not provided'}
                  </span>
                </div>
              </div>

              {/* Logout */}
              <button className="logout-btn" onClick={handleLogout}>
                Sign Out
              </button>

            </div>

            {/* ── Change Password Card ── */}
            <div className="password-card">
              <h3 className="password-title">Change Password</h3>

              <div className="password-form">
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                {/* Error message */}
                {passErr && (
                  <p className="pass-error">{passErr}</p>
                )}

                {/* Success message */}
                {passMsg && (
                  <p className="pass-success">{passMsg}</p>
                )}

                <button
                  className="change-pass-btn"
                  onClick={handleChangePassword}
                  disabled={passLoad}
                >
                  {passLoad ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
            <BottomNav />
    </div>
  );
}

export default Profile;