type LoginCardProps = {
  setLoggedIn: (value: boolean) => void;
};

export default function LoginCard({ setLoggedIn }: LoginCardProps) {
  return (
    <div className="login-card">
      <h2>Login</h2>

      <label>Email</label>
      <input type="email" />

      <label>Password</label>
      <input type="password" />

      <button
        className="login-btn"
        onClick={() => setLoggedIn(true)}
      >
        Login
      </button>
    </div>
  );
}
