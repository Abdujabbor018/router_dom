import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Header from "./Components/Header/Header";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import ContactUs from "./pages/ContactUs/ContactUs"

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Header />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contactus" element={<ContactUs/>}/>
      </Route>
    </Routes>
  );
};

export default App;
