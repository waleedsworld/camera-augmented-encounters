import { describe, it, expect } from "vitest";
import { reducer } from "./use-toast";

type State = { toasts: Array<Record<string, unknown> & { id: string }> };

const emptyState: State = { toasts: [] };

const makeToast = (id: string) => ({ id, open: true, title: `toast-${id}` });

describe("use-toast reducer", () => {
  it("adds a toast", () => {
    const next = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    expect(next.toasts).toHaveLength(1);
    expect(next.toasts[0].id).toBe("1");
  });

  it("caps the visible toasts at the limit of one", () => {
    let state = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    state = reducer(state, {
      type: "ADD_TOAST",
      toast: makeToast("2") as never,
    });
    expect(state.toasts).toHaveLength(1);
    // Newest toast is kept.
    expect(state.toasts[0].id).toBe("2");
  });

  it("updates an existing toast in place", () => {
    let state = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    state = reducer(state, {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "changed" } as never,
    });
    expect(state.toasts[0].title).toBe("changed");
  });

  it("marks a toast closed on dismiss without removing it", () => {
    let state = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    state = reducer(state, { type: "DISMISS_TOAST", toastId: "1" });
    expect(state.toasts).toHaveLength(1);
    expect(state.toasts[0].open).toBe(false);
  });

  it("removes a specific toast", () => {
    let state = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    state = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });
    expect(state.toasts).toHaveLength(0);
  });

  it("clears all toasts when removing with no id", () => {
    let state = reducer(emptyState as never, {
      type: "ADD_TOAST",
      toast: makeToast("1") as never,
    });
    state = reducer(state, { type: "REMOVE_TOAST", toastId: undefined });
    expect(state.toasts).toHaveLength(0);
  });
});
