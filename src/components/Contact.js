const Contact = () => {
  return (
    <section id="contact" className="py-20 px-10 bg-gradient-to-r from-gray-900 to-gray-700 text-white text-center">
      <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
      <p className="text-lg text-gray-300 mb-8">I'd love to connect with you!</p>

      <div className="max-w-lg mx-auto bg-gray-800 p-8 rounded-lg shadow-lg">
        <p className="text-xl font-semibold">📧 Email</p>
        <a href="mailto:abhi1906.bhargav@gmail.com" className="block text-blue-400 hover:underline text-lg mt-2">
          abhi1906.bhargav@gmail.com
        </a>

        <p className="text-xl font-semibold mt-6">🔗 LinkedIn</p>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
          className="block text-blue-400 hover:underline text-lg mt-2">
          linkedin.com
        </a>

        <p className="text-xl font-semibold mt-6">📞 Phone</p>
        <p className="text-gray-300 text-lg mt-2">+91 9050340631</p>

        <button className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105">
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhi1906.bhargav@gmail.com" target="_blank" rel="noopener noreferrer">
              Contact Me
        </a>
          </button>
      </div>
    </section>
  );
};

export default Contact;


//   import React from 'react';

// const SocialMedia = () => {
//   return (
//     <div className="social-media">
//       <a href="#" style={{ '--i': 7 }} onClick={() => window.location.href = 'https://instagram.com/'}>
//         <i className='bx bxl-instagram bx-tada'></i>
//       </a>
//       <a href="#" style={{ '--i': 8 }} onClick={() => window.location.href = 'https://facebook.com/'}>
//         <i className='bx bxl-facebook bx-tada'></i>
//       </a>
//       <a href="#" style={{ '--i': 9 }} onClick={() => window.location.href = 'https://twitter.com/'}>
//         <i className='bx bxl-twitter bx-tada'></i>
//       </a>
//       <a href="#" style={{ '--i': 10 }} onClick={() => window.location.href = 'https://github.com/'}>
//         <i className='bx bxl-github bx-tada'></i>
//       </a>

//       <a href="#" className="button" onClick={() => window.location.href = 'https://linkedin.com/'}>
//         <i className='bx bxl-gmail bx-spin'></i>Contact.
//       </a>
//     </div>
//   );
// };

// export default SocialMedia;
