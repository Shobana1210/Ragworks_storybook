import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Button } from "./Button";
import { test, expect, vi } from "vitest";


test("renders button with label", () => {
  render(<Button label="Click me" />);
  expect(screen.getByText("Click me")).toBeInTheDocument();
});

test("calls onClick when clicked", () => {
  const handleClick = vi.fn(); // ✅ use vi.fn()
  render(<Button label="Click me" onClick={handleClick} />);
  fireEvent.click(screen.getByText("Click me"));
  expect(handleClick).toHaveBeenCalledTimes(1);
});

test("Button > renders with text", () => {
  render(<Button label="Hello" />);
  expect(screen.getByText("Hello")).toBeInTheDocument();
});
