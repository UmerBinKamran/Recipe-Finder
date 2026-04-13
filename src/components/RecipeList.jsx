import { Container, Row, Col } from "react-bootstrap";
import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes }) {
  if (recipes.length === 0) {
    return (
      <Container className="text-center my-5">
        <h5 className="text-muted">No recipes found for this category.</h5>
      </Container>
    );
  }

  return (
    <Container>
      <Row xs={1} sm={2} lg={3} className="g-4">
        {recipes.map((recipe) => (
          <Col key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
