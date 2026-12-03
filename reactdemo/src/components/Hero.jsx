
function Hero({title,description,buttonText,image}){
  return(
    <section className='hero'>
    <div className='hero-content'>

        <h1>{title}</h1>
        <p>{description}</p>
        <button>{buttonText}</button>
    </div>

    <div className='hero-image'>
      <img src={ image}></img>

    </div>

    </section>
  )
}

export default Hero