import { Badge, Button, Container } from 'react-bootstrap';

export default function Hero() {
  return (
    <section id="hero" className="py-5 bg-light">
      <Container className="text-center">
        <Badge bg="primary" className="mb-3">Available for hire</Badge>
        <h1 className="display-5 fw-bold">Creative Developer Building Scalable Apps</h1>
        <p className="lead text-secondary mb-4">
          Specializing in modern JavaScript frameworks like React and Vite to create seamless user
          experiences and robust backend integrations.
        </p>
        <div>
          <Button variant="primary" href="#projects" className="me-2">View Projects</Button>
          <Button variant="outline-primary" href="#contact">Contact Me</Button>
        </div>
      </Container>
    </section>
  );
}
