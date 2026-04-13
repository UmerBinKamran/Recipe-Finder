import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Badge, Button, ListGroup } from "react-bootstrap";
import recipes from "../data/recipes";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(id));

  if (!recipe) {
    return (
      <Container className="text-center my-5">
        <h4 className="text-muted">Recipe not found.</h4>
        <Button as={Link} to="/" variant="dark" className="mt-3">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Button as={Link} to="/" variant="outline-dark" className="mb-4">
        ← Back to Recipes
      </Button>
      <Row>
        <Col md={6}>
          <img
            src={recipe.image}
            alt={recipe.name}
            className="img-fluid rounded shadow"
            style={{ width: "100%", height: "350px", objectFit: "cover" }}
          />
        </Col>
        <Col md={6}>
          <Badge bg="dark" className="mb-2">
            {recipe.category}
          </Badge>
          <h2>{recipe.name}</h2>
          <p className="text-muted">{recipe.description}</p>

          <h5 className="mt-4"> Ingredients</h5>
          <ListGroup variant="flush" className="mb-4">
            {recipe.ingredients.map((ingredient, index) => (
              <ListGroup.Item key={index}>✔ {ingredient}</ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <h5> Steps</h5>
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index} className="mb-2">
                {step}
              </li>
            ))}
          </ol>
        </Col>
      </Row>
    </Container>
  );
}
