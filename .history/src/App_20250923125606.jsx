import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import BgImage From "./assets/bg.png";
import BgImage from "./assets/bg.png";;


const BgStyle = {
  backgroundImage: 'url($BgImage)',
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",

}

const App = () => {
  return (
    <>
      <div className="overflow-x-hidden">
        <div style={BgStyle}>
          <Navbar />
          <Hero />
        </div>
      </div>
    </>
  );
};
export default App;
