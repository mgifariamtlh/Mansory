import React from "react";
// import "./HeaderLayout.css"; // Jika ingin CSS terpisah

const HeaderLayout = () => {
    return (
      // <header className="w-full h-[5.5rem] px-6 py-3 flex justify-between items-center bg-white bg-opacity-80 backdrop-blur-sm border border-y-gray-400 z-50">
      <header className="w-full h-[5.5rem] px-6 py-3 flex justify-between items-center bg-white bg-opacity-80 backdrop-blur-sm z-50">
        {/* Search Bar */}
        <div className="flex items-center w-full max-w-full bg-gray-200 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 h-14 px-4">
          <i className="uil uil-search text-gray-500 text-xl mr-2"></i>
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent focus:outline-none text-gray-800 placeholder-gray-400 rounded-l-xl py-2 px-4"
          />
        </div>
  
        {/* Profile Icon */}
        <div className="flex items-center space-x-4">
          {/* <i className="uil uil-bell text-xl text-gray-700 cursor-pointer"></i> */}
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <div className="indicator">
              <span class="material-symbols-outlined">notifications</span>
                {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg> */}
                <span className="badge badge-sm indicator-item">8</span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
              <div className="card-body">
                <span className="text-lg font-bold">8 Pesan</span>
                <span className="text-info">Subtotal: $999</span>
                <div className="card-actions">
                  <button className="btn btn-primary btn-block">View Notif</button>
                </div>
              </div>
            </div>
          </div>
          <i className="uil uil-user-circle text-2xl text-gray-700 cursor-pointer"></i>
        </div>
      </header>
    );
  };

  export default HeaderLayout;
// const HeaderLayout = () => { <header className="fixed top-0 left-[110px] right-0 h-16 px-6 py-3 flex justify-between items-center bg-white bg-opacity-80 backdrop-blur-sm shadow-md z-50">
//   return (
//     <header className="w-full px-6 py-3 flex justify-between items-center bg-white bg-opacity-80 backdrop-blur-sm shadow-md fixed top-0 left-0 z-50">
//       {/* Search Bar */}
//       <div className="flex items-center w-full max-w-md">
//         <i className="uil uil-search text-gray-500 text-xl mr-2"></i>
//         <input
//           type="text"
//           placeholder="Search..."
//           className="w-full bg-transparent focus:outline-none text-gray-800 placeholder-gray-400"
//         />
//       </div>

//       {/* Profile Icon */}
//       <div className="flex items-center space-x-4">
//         <i className="uil uil-bell text-xl text-gray-700 cursor-pointer"></i>
//         <i className="uil uil-user-circle text-2xl text-gray-700 cursor-pointer"></i>
//       </div>
//     </header>
//   );
// };

// export default HeaderLayout;
