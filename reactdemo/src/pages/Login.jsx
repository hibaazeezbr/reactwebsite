function Login() {

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Welcome Back!</h1>
        <p className="subtitle">Login to your account</p>

        <form>

          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit">Login</button>

        </form>

        <p className="register">
          Don't have an account? <a href="/register">Register</a>
        </p>

      </div>

    </div>
  )
}

export default Login