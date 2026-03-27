import { Card, Col, Container, Row, Badge } from 'react-bootstrap';

const projects = [
  {
    title: 'E-Commerce Platform',
    tags: ['React', 'Bootstrap', 'Redux'],
    description: 'A full-featured e-commerce system with payment gateway integration and real-time inventory.',
    img: 'https://picsum.photos/id/1011/600/400',
  },
  {
    title: 'Task Management Tool',
    tags: ['React', 'TypeScript', 'API'],
    description: 'A productivity app featuring drag-and-drop tasks and team collaboration workflow.',
    img: 'https://picsum.photos/id/1005/600/400',
  },
  {
    title: 'Weather Dashboard',
    tags: ['OpenWeather', 'Charts', 'Geolocation'],
    description: 'Visualizing real-time weather data with dynamic charts and predictions support.',
    img: 'https://picsum.photos/id/1003/600/400',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="mb-4 text-center">My Recent Work</h2>
        <p className="text-center text-muted mb-5">A showcase of technical skills and creative solutions.</p>
        <Row>
          {projects.map((project) => (
            <Col key={project.title} xs={12} md={6} lg={4} className="mb-4">
              <Card className="project-card h-100">
                <Card.Img variant="top" src={project.img} alt={project.title} />
                <Card.Body>
                  <div className="mb-2">
                    {project.tags.map((tag) => (
                      <Badge key={`${project.title}-${tag}`} bg="secondary" className="me-1">{tag}</Badge>
                    ))}
                  </div>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                </Card.Body>
                <Card.Footer className="bg-transparent border-top-0">
                  <a href="#contact" className="text-primary">View Project Details →</a>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
