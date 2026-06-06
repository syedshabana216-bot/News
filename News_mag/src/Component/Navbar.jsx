import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Navbar = ({setcategory}) => {
  const navigate = useNavigate()

  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
  <div className="container-fluid">
    <a onClick={() => navigate('/')} className="navbar-brand badge bg-light text-dark fs-4" style={{ cursor: "pointer" }}><span>NewsMag</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <div className="nav-link" style={{ cursor: "pointer" }} onClick={() => { setcategory("technology"); navigate('/news') }}>Technology</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" style={{ cursor: "pointer" }} onClick={() => { setcategory("business"); navigate('/news') }}>Business</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" style={{ cursor: "pointer" }} onClick={() => { setcategory("health"); navigate('/news') }}>Health</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" style={{ cursor: "pointer" }} onClick={() => { setcategory("sports"); navigate('/news') }}>Sports</div>
        </li>
        <li className="nav-item">
          <div className="nav-link" style={{ cursor: "pointer" }} onClick={() => { setcategory("entertainment"); navigate('/news') }}>Entertainment</div>
        </li>
        
      </ul>
      
    </div>
  </div>
</nav>
    </>
  )
}
export default Navbar
