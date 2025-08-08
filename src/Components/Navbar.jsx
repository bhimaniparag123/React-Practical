import React from "react";
import { Container, Navbar, Nav, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import Logo from "../assets/Logo.png";

export default function Header() {
  return (
    <Navbar expand="lg" className="custom-navbar shadow-sm py-3">
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/" className="d-flex align-items-center fw-bold fs-4 text-white">
          <img
            src={Logo}
            alt="Logo"
            className="me-2 rounded-circle"
            style={{ width: "40px", height: "40px", objectFit: "cover" }}
          />
          RecipeBook
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 bg-light" />

        {/* Menu Items */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link href="/" className="nav-link-custom">
              Home
            </Nav.Link>
            <Nav.Link href="/add" className="nav-link-custom">
              Add Recipe
            </Nav.Link>
            <Nav.Link href="/about" className="nav-link-custom">
              About
            </Nav.Link>
            <Button href="/signup" variant="light" className="ms-lg-3 rounded-pill px-4 fw-semibold">
              Sign Up
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
