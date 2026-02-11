import React, { lazy } from "react";
import { BrowserRouter ,Routes ,Route} from "react-router-dom";
import Home from "./Home";
import Header from "./Header";
import About from "./About";
import Products from "./Products";
import Teams from "./Teams";
// import Footer from "./Footer";

import Senior from "./Senior";
import Toyota from "./Toyota";
import Volvo from "./Volvo";
import Mercedes from "./Mercedes";
import Allstude from "./Allstude";
import Success from "./Success";
import Failer from "./Failer";
const Lazyfooter = lazy(()=>import('./Footer'))



const App =()=>{
  
    return(
    <BrowserRouter>
    <Header/>
       <Routes>
         <Route path="/" element={<div> Main Page</div>}/>
         <Route path="/home" element={<Home/>}/>
         <Route path="/about" element={<About/>}/>
        <Route path="/products" element={<Products/>}>
         <Route path="toyota" element={<Toyota/>}/>
         <Route path="volvo" element={<Volvo/>}/>
         <Route path="mercedes" element={<Mercedes/>}/>

        
        </Route>

         <Route path="/teams" element={<Teams/>}/>
          <Route path="/footer" element={
            <React.Suspense fallback ={<div>Loading...........</div>}>
              <Lazyfooter/>
            </React.Suspense>
          } />

       
         <Route path="/senior"  element={<Senior/>}/>
         <Route path="/*" element={<div> Page Is Not Founded</div>}/>
         <Route path="/students" element={<Allstude/>}>
           <Route path=":uu" element ={<Success/>}/>
            <Route path="555" element ={<Failer/>}/>

         </Route>
         
       </Routes>
    </BrowserRouter>
    )
}

export default App;