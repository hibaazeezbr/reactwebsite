import { Link } from "react-router-dom"

function Navbar(){
  return(
    <nav>
      <h2>Mywebsite</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/About">About</Link></li>
          <li>service</li>
          <li>contact</li>

        </ul>
        <button>Logout</button>
    </nav>
  )
}

export default Navbar
