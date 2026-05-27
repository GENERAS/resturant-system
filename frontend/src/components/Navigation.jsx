// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'

// function Navigation({ token, user, onLogout }) {
//   const navigate = useNavigate()

//   const handleLogout = () => {
//     onLogout()
//     navigate('/login')
//   }

//   return (
//     <nav className="bg-white border-b border-gray-300">
//       <div className="container mx-auto px-4 py-3">
//         <div className="flex justify-between items-center">
//           <div className="flex space-x-6">
//             <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">
//               Restaurant Admin
//             </Link>
//             {token && (
//               <Link to="/food" className="text-gray-700 hover:text-gray-900">
//                 Food Management
//               </Link>
//             )}
//           </div>
//           <div className="flex space-x-4 items-center">
//             {token && user && (
//               <span className="text-gray-600 text-sm">
//                 Welcome, {user.username || user.email}
//               </span>
//             )}
//             {!token ? (
//               <>
//                 <Link to="/login" className="text-gray-700 hover:text-gray-900">
//                   Login
//                 </Link>
//                 <Link to="/register" className="text-gray-700 hover:text-gray-900">
//                   Register
//                 </Link>
//               </>
//             ) : (
//               <button
//                 onClick={handleLogout}
//                 className="text-gray-700 hover:text-gray-900"
//               >
//                 Logout
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navigation

import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navigation({ token, user, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-300">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex space-x-6">
            <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">
              Restaurant Admin
            </Link>
            {token && (
              <>
                <Link to="/food" className="text-gray-700 hover:text-gray-900">
                  Food Menu
                </Link>
             
              </>
            )}
          </div>
          <div className="flex space-x-4 items-center">
            {token && user && (
              <span className="text-gray-600 text-sm">
                {user.username} ({user.role || 'waiter'})
              </span>
            )}
            {!token ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-gray-900">
                  Login
                </Link>
                <Link to="/register" className="text-gray-700 hover:text-gray-900">
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-gray-900"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation