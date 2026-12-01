import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the draggable items and the page layout", () => {
  render(<App />);

  expect(screen.getByText("Items")).toBeInTheDocument();
  expect(screen.getAllByText("Task one")).toHaveLength(3);
  expect(screen.getByText("header")).toBeInTheDocument();
  expect(screen.getByText("body")).toBeInTheDocument();
  expect(screen.getByText("footer")).toBeInTheDocument();
});
