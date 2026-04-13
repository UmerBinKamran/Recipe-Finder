import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="text-center my-5">
      <h1 style={{ fontSize: "6rem" }}>404</h1>
      <h4 className="text-muted mb-4">Oops! Page not found.</h4>
      <p className="text-muted">
        The page you're looking for doesn't exist or was moved.
      </p>
      <Button as={Link} to="/" variant="dark" className="mt-2">
        ← Back to Home
      </Button>
    </Container>
  );
}
