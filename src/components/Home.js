import React from "react";

const Home = () => {
  return (
    <section id="home" className="h-screen flex flex-col md:flex-row items-center justify-center text-center md:text-left bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6">
      
      {/* <img src="/AB.jpg-removebg-preview.png" alt="My Profile" className="w-52 h-52 rounded-full mb-6 shadow-lg" /> */}
      <img src="/Ab.jpeg" alt="My Profile" className="w-40 h-40 md:w-40 md:h-60 rounded-full mx-auto md:mx-0" />


      <div className="md:ml-8">
        <h1 className="text-4xl font-bold mt-4">Hello, I'm <span className="text-yellow-300">Abhishek</span></h1>
        <p className="text-xl mt-2 font-light">Attended at Chitkara University</p>

        <button className="mt-6 px-8 py-3 bg-white text-blue-500 font-semibold text-lg rounded-lg shadow-lg hover:bg-gray-200 transition-all"
        onClick={() => window.open("https://www.linkedin.com/", "_blank")}

        >
          Hire Me
        </button>
      </div>
    </section>
  );
};

export default Home;
