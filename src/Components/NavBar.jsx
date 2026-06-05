import React from 'react'
//import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';
const NavBar = () => {
  let navitems={
    color: "white",
    marginLeft:"10px",
    marginRight:"10px"
  }
  let navigate=useNavigate();
  let handleGetStarted=()=>{
    navigate("/upload")
  }
  return (
    <div>
        <Navbar expand="lg" className="custom-navbar shadow-sm sticky-top navbar-dark">
            <Container>
                <Navbar.Brand href="#home" className="brand-container">
                <div className="brand-text">
                    HIRE<span className="brand-accent">LENS</span>
                </div>
                </Navbar.Brand>
                
                {/* This is the part that was invisible */}
                <Navbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler" />
                
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto gap-4 align-items-center">
                    <Nav.Link as={Link} to="/"  className="nav-custom-link">Home</Nav.Link>
                    <Nav.Link as={Link} to="/upload" className="nav-custom-link">UploadResume</Nav.Link>
                    {/* <Nav.Link as={Link} to="/result" className="nav-custom-link">Pricing</Nav.Link> */}
                    <button onClick={()=>{handleGetStarted()}}className="btn-get-started">Get Started</button>
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </div>
  )
}

export default NavBar