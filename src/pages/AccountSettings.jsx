export default function AccountSettings({ userData }) {
  return (
    <div className="account-screen">
      <div className="account-header">
        <h2>Account Settings</h2>
        <div className="profile-row">
          <div className="avatar-wrap">
            <img src="https://i.pravatar.cc/100?img=47" alt="Profile" />
            <div className="avatar-badge">
              <svg viewBox="0 0 24 24">
                <path d="M12 15.2A3.2 3.2 0 1 0 12 8.8a3.2 3.2 0 0 0 0 6.4zm6.4-9.6h-1.44l-1.28-1.6H8.32L7.04 5.6H5.6A1.6 1.6 0 0 0 4 7.2v9.6A1.6 1.6 0 0 0 5.6 18.4h12.8a1.6 1.6 0 0 0 1.6-1.6V7.2a1.6 1.6 0 0 0-1.6-1.6z" />
              </svg>
            </div>
          </div>
          <div className="profile-info">
            <div className="name">{userData.name}</div>
            <div className="email">{userData.email}</div>
          </div>
        </div>
      </div>
      <div className="account-body">
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        <hr className="account-divider" />
      </div>
    </div>
  );
}
