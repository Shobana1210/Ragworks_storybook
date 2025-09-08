import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { Input } from "./Input";

test("renders label and input", () => {
  render(<Input id="name" label="Name" placeholder="type" />);
  expect(screen.getByLabelText("Name")).toBeInTheDocument();
});

test("accepts typing", async () => {
  render(<Input id="name" label="Name" />);
  const input = screen.getByLabelText("Name") as HTMLInputElement;
  await userEvent.type(input, "hello");
  expect(input.value).toBe("hello");
});
