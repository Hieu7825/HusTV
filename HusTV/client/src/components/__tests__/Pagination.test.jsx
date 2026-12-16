import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "../Pagination";

const pageButtons = () =>
  screen
    .getAllByRole("button")
    .map((b) => b.textContent.trim())
    .filter((t) => /^\d+$/.test(t));

describe("Pagination", () => {
  it("shows every page when there are 5 or fewer", () => {
    render(<Pagination currentPage={1} totalPages={4} onPageChange={() => {}} />);
    expect(pageButtons()).toEqual(["1", "2", "3", "4"]);
  });

  it("collapses the middle pages with dots", () => {
    render(<Pagination currentPage={25} totalPages={100} onPageChange={() => {}} />);
    expect(pageButtons()).toEqual(["1", "24", "25", "26", "100"]);
    expect(screen.getAllByText("...")).toHaveLength(2);
  });

  it("disables Previous on the first page and Next on the last", () => {
    const { rerender } = render(
      <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
    );
    expect(screen.getByRole("button", { name: /previous/i })).toBeDisabled();

    rerender(<Pagination currentPage={10} totalPages={10} onPageChange={() => {}} />);
    expect(screen.getByRole("button", { name: /next/i })).toBeDisabled();
  });

  it("calls onPageChange with the page that was clicked", async () => {
    const onPageChange = vi.fn();
    render(<Pagination currentPage={2} totalPages={10} onPageChange={onPageChange} />);

    await userEvent.click(screen.getByRole("button", { name: "3" }));
    await userEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(onPageChange).toHaveBeenNthCalledWith(1, 3);
    expect(onPageChange).toHaveBeenNthCalledWith(2, 3);
  });
});
