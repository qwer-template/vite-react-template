import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Index from "../index";

describe("Index Page", () => {
  it("renders the index page", () => {
    render(<Index />);
    expect(screen.getByText(/Get started by editing/i)).toBeInTheDocument();
  });

  it("displays the correct file path", () => {
    render(<Index />);
    expect(screen.getByText("src/pages/index.tsx")).toBeInTheDocument();
  });
});
