import Featurecard from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/hero";
import Navbar from "../components/Navbar";


function Home(){
    return(
        <div>
            <Navbar/>

            <Hero
            title="Welcome toMywebsite"
            description="we create modern,responsive and user-friendly websites.
                         Build your online presence with our professional services"
            buttonText="Get started"
            image="https://miro.medium.com/v2/resize:fit:1400/0*a4tPkuY4YxmXCHXq"
            />
            <Featurecard
            i="💻"
            h="Fast performance"
            p="Optimized websites for fast loading speed"
            />
            <Featurecard
            i="📱"
            h="responsive Design"
            p="Works perfectly on mobile and desktop."
            />
            <Featurecard
            i="🎨"
            h="Modern UI"
            p="Clean and professional interface Design"
            />
            <Footer/>
        </div>
    )
}

export default Home