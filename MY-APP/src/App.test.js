import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders web engineering heading", () => {
  render(<App />);
  const heading = screen.getByText(/web engineering portal/i);
  expect(heading).toBeInTheDocument();
});
