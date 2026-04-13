import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={recipe.image}
        alt={recipe.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="dark">{recipe.category}</Badge>
        </div>
        <Card.Title>{recipe.name}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">
          {recipe.description}
        </Card.Text>
        <Button
          as={Link}
          to={`/recipe/${recipe.id}`}
          variant="dark"
          className="mt-auto"
        >
          View Recipe
        </Button>
      </Card.Body>
    </Card>
  );
}
