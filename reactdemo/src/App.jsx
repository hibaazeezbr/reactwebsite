
import './App.css'
// import Navbar from './components/Navbar.jsx'
// import Hero from './components/hero.jsx'
// import Features from './components/Features.jsx'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'




function App(){
    return(
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Services" element={<Services/>}/>
       </Routes>
       </BrowserRouter>
    )
}

export default App

// import { useState } from "react";

// const { useState } = require("react");

// import { useState } from "react";

// import img from './assets/images.jpg'


// function App(){
//   return(
//     <div className='demo'>
  
//       <h1>welcome to react</h1>
//       <p>my first react class</p>
//       <button> click me</button>
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10" alt="" />
//       <img src={img} alt="" />

//     </div>
     
//   )

// }


// function Product(){
//   return(
//     <div className="container">

//       <div className="profile">

//         <div className="profile-info">
//           <h2>Angga Risky <span className='verified'>✓</span></h2>
//       <p>Senior product Designer</p>
//       <div className='status'>
//         <div>
//           <h2>24</h2>
//           <p>Kursus</p>
//         </div>

//         <div>
//           <h2>12.5k</h2>
//           <p>Student</p>
//         </div>

//         <div>
//           <h2>4.9</h2>
//           <p>rating</p>
//         </div>
//         </div>
//         <br></br>

//         </div>
//          <h3>Kursus Terpopuler</h3>
//          <br></br>

//           <div className="course">
//             <div className="course-icon react">RE</div>
//             <div>
//               <h4>Mastering React Hooks</h4>
//               <p><i class="fa-regular fa-user-group" ></i>1,240 siswa</p>
//             </div>
//             <button>→</button>
//           </div>
         

//           <div className="course">
//             <div className="course-icon typescript">TS</div>
//             <div>
//               <h4>Advanced TypeScript</h4>
//               <p><i class="fa-regular fa-user-group"></i>890 siswa</p>
//             </div>
//             <button>→</button>
//           </div>

//           <div className="course">
//             <div className="course-icon design">UI</div>
//             <div>
//               <h4>UI/UX Design Fundamentals</h4>
//               <p><i class="fa-regular fa-user-group" ></i>2,100 siswa</p>
//             </div>
//             <button>→</button>
//           </div>

        
//       </div>
//     </div>  
     
      
      

//   )

// }

// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [darkMode, setDarkMode] = useState(true);

//   return (
//     <div className={darkMode ? "app dark" : "app light"}>

  
    
//       <Navbar/>
//       <Hero/>
//       <Features/>
//        <button
//         className="theme-toggle"
//         onClick={() => setDarkMode(!darkMode)}
//       >
//         {darkMode ? "☀️" : "🌙"}
//       </button>

      
//     </div>
    
//   )
// }



// export default App;



// import React,{use} from "react";
// import { useState }from 'react';


// function App(){
//   const[count,setcount]=useState(0)
//   function inc(){
//     setcount(count+1)
//   }
//   function dec(){
//     setcount(count-1)
//   }
//   function reset(){
//     setcount(0)
//   }
//   return(
//     <div>
//       <h2>counter:{count}</h2>
//       <button onClick={inc}>increase</button>
//       <button onClick={dec}>increase</button>
//       <button onClick={reset}>reset</button>
//     </div>
//   )
  
// }


// problem 1
// import React, {useState} from "react";

// function App(){
//   const[quantity,setQuantity]=useState(8)
//   const price=50000;

//   const increase =() =>{
//     setQuantity(quantity + 1);

//   };
//   const decrease =()=>{
//     if (quantity > 1){
//       setQuantity(quantity-1);
//     }
//   };
//   const total = price * quantity;
//   return(
//     <div style={{ 
//       textAlign:"center",
//       backgroundColor:"grey",
//       color:"white",
//       minHeight:"100vh",
//       padding:"20px"
//     }}>

//       <h2>Product:Laptop</h2>
//       <h3>Price:$50000</h3>
//       <button onClick={()=> setQuantity(quantity -1)}
//         disabled={quantity ===1 }>-</button>
//       <span style={{ margin: "10px"}}>{quantity}</span>

//       <button onClick={()=> setQuantity(quantity + 1)}> +</button>
//       <h3>total:${quantity *50000}</h3>
//     </div>
//   );
// }

// export default App

// problem 2

// import { useState } from "react";

// function App(){
//     const [size,setSize]=useState(20)
//     return(
//         <div>
//             <h2>font size changer</h2>
//             <p style={{fontSize:size}}>welcome to react learning</p>
//             <button onClick={()=>setSize(size + 2)}>increase</button>
//             <button onClick={()=>setSize(size - 2)} disabled={size <= 10}>decrease</button>
//         </div>
//     )

// }
// export default App


// problem 3 background color changer

// function App(){
//     const [color,setColor]=useState('white')
//     return(
//         <div style={{backgroundColor:color,padding:'50px'}}>
//             <h2>baground color changer</h2>
//             <button onClick={()=>setColor('red')}>Red</button>
//             <button onClick={()=>setColor('green')}>green</button>
//             <button onClick={()=>setColor('blue')}>blue</button>
//         </div>
//     )
// }
// export default App







// useEffect


// import { useState,useEffect } from 'react';
// function App(){
//   const [count, setCount]= useState(0)
//   const[name,setName]=useState("")

//   useEffect(()=>{
//     console.log("count:",count)
//     console.log("name",name)

//   },[count,name])

// return(
//   <div>
//     <h2>counter:{count}</h2>
//     <button onClick={()=> setCount(count + 1)}>
//       increase
//     </button>
//      <button onClick={()=> setCount(count - 1)}>
//       decrease
//     </button>
//      <button onClick={()=> setCount(0)}>
//       reset
//     </button>


//    <input type="text"
//    value={name} onChange={(e)=>setName(e.target.value)}
//    placeholder="enter a name" />


//   </div>
// )
// }
 
// export default App



// function Mode() {
//   const [DarkMode, setDarkMode] = useState(false);

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         color: DarkMode ? "white" : "black",
//         backgroundColor: DarkMode ? "black" : "white",
//       }}
//     >
//       <h1 style={{ fontSize: "30px" }}>
//         {DarkMode ? "Dark Mode" : "Light Mode"}
//       </h1>
//       <button
//         onClick={() => setDarkMode(!DarkMode)}>
//         changetheme
//       </button>
//     </div>
//   );
// }

// export default Mode;


// function Like() {
//   const [Liked, setLiked] = useState(false);

//   return (
//     <div>
//      <h1>like here</h1>
//       <button onClick={() => setLiked(!Liked)}>
//         <i className="fa-solid fa-heart" style={{ color: Liked ? "white" : "red" }}></i>
//       </button>
//     </div>
//   );
// }

// export default Like


// function Like() {
//   const [Liked, setLiked] = useState(false);

//   return (
//     <div>
//      <h1>like here</h1>
//       <button onClick={() => setLiked(!Liked)}>
//        {Liked? '❤️ Liked':'🤍 Like'}
//       </button>
//     </div>
//   );
// }

// export default Like


// dummy json

// function App(){
//     const[users,setUsers]=useState([])
//     async function getUsers() {
//         const response=await fetch('')
//         const data=await response.json()
//         setUsers(data.products)

//     }
//     getUsers()
//     return(
//     <div className="container">
//         {users.map((product)=>(
//             <div className="card">
//                 <img src={product.thumbnail} alt="" />
//                 <h3>{product.title}</h3>
//                 <p>{product.discription}</p>
//                 <button>Buy Now</button>
//             </div>
//         ))
//     }
//     </div>
//     )
// }

// export default App



