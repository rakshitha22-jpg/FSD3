import { Container, Nav } from 'react-bootstrap';

export default function Navigation() {
  return (
    <nav className="bg-dark text-white">
      <Container className="d-flex flex-row flex-wrap justify-content-center gap-3 py-3">
        <a className="navbar-brand text-white fw-bold" href="#hero">DevPortfolio</a>
        <Nav className="d-flex flex-row gap-3">
          <Nav.Link className="text-white" href="#hero">Home</Nav.Link>
          <Nav.Link className="text-white" href="#projects">Projects</Nav.Link>
          <Nav.Link className="text-white" href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </nav>
  );
}
