import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../components/App"; // Adjust this import path if needed

describe("App Component", () => {
  test("renders welcome heading", () => {
    render(<App />);
    const headingElement = screen.getByRole("heading", {
      name: /Welcome to My Fullstack App/i,
    });
    expect(headingElement).toBeInTheDocument();
  });

  test("renders paragraph text", () => {
    render(<App />);
    const paragraphText = screen.getByText(
      /This is a starter template for a fullstack application/i,
    );
    expect(paragraphText).toBeInTheDocument();
  });
});
