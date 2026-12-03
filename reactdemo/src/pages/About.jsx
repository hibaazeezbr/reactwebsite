import Hero from "../components/hero";
import Navbar from "../components/Navbar";



function About(){
    return(
        <div>
            <Navbar/>
            <Hero
            title="About Us"
            description="My website is a modern web development compnay focused on building responsive,fast and user-friendly websites.We help business grow thier online presence with professional design and development solutions."
            buttonText="know more"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Or4aCw2AbnYdjc8EBk7UFvSP8mFLamxX1X8A0lWYdA&s"

            
            />
            <Footer/>

        </div>
    )
}
export default About
