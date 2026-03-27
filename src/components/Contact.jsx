import { Button, Col, Container, Form, Row } from 'react-bootstrap';

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-white">
      <Container>
        <h2 className="text-center mb-4">Get In Touch</h2>
        <p className="text-center text-muted mb-4">Have a project in mind? Let's talk.</p>
        <Row className="justify-content-center">
          <Col xs={12} md={10} lg={8}>
            <Form>
              <Form.Group className="mb-3" controlId="fullName">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" placeholder="name@example.com" required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Your Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="How can I help you?" required />
              </Form.Group>
              <Button type="submit" variant="primary">Send Message</Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
