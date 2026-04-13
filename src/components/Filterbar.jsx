import { Container, ButtonGroup, Button } from "react-bootstrap";

const categories = ["All", "Breakfast", "Lunch", "Dinner"];

export default function FilterBar({ activeCategory, onCategoryChange }) {
  return (
    <Container className="my-4 text-center">
      <ButtonGroup>
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "dark" : "outline-dark"}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </Button>
        ))}
      </ButtonGroup>
    </Container>
  );
}
