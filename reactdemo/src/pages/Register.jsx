function Register() {

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Create Account</h1>
        <p className="subtitle">Register your account</p>

        <form>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" />

          <button type="submit">Register</button>

        </form>

        <p className="register">
          Already have an account? <a href="/login">Login</a>
        </p>

      </div>

    </div>
  )
}

export default Register