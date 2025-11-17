// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Navbar({ collapsed, toggle, onLogout, userEmail }) {
//   return (
//     <div className={`navbar ${collapsed ? 'collapsed' : ''}`}>
//       <div className="nav-top">
//         <h3 className="brand">My App demo</h3>
//         <button className="toggle-btn" onClick={toggle}>{collapsed ? '▶' : '◀'}</button>
//       </div>
//       <div className="nav-links">
//         <div className="nav-item">
//           <Link to="/dashboard" className="tab">Dashboard</Link>
//         </div>
//         <div className="nav-item">
//            <Link to="/reports" className="tab">Reports</Link>
//         </div>
//         <div className="nav-item">
//           <Link to="/settings" className="tab">Settings</Link>
//         </div>
//       </div>
//       <div className="nav-bottom">
//         <div className="user">{userEmail}</div>
//         <button className="btn small" onClick={onLogout}>Logout</button>
//       </div>
//     </div>
//   )
// }
// LINKS WERE PROVIDED WRONG-FIXED!!
import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ collapsed, toggle, onLogout, userEmail }) {
  return (
    <div className={`navbar ${collapsed ? 'collapsed' : ''}`}>
      <div className="nav-top">
        <h3 className="brand">My App demo</h3>
        <button className="toggle-btn" onClick={toggle}>
          {collapsed ? '▶' : '◀'}
        </button>
      </div>

      <div className="nav-links">
        <div className="nav-item">
          <Link to="/dashboard" className="tab">Dashboard</Link>
        </div>
        <div className="nav-item">
          <Link to="/dashboard/reports" className="tab">Reports</Link>
        </div>
        <div className="nav-item">
          <Link to="/dashboard/settings" className="tab">Settings</Link>
        </div>
      </div>

      <div className="nav-bottom">
        <div className="user">{userEmail}</div>
        <button className="btn small" onClick={onLogout}>Logout</button>
      </div>
    </div>
  )
}


