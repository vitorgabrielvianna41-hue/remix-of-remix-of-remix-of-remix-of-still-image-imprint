import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WistiaPlayer } from "@/components/wistia-player";
import { offerStateAfterProgress } from "@/lib/playback";

afterEach(cleanup);

describe("Wistia presentation", () => {
  it("follows real time across pause and resume and reaches full progress on end", () => {
    const { container } = render(<WistiaPlayer initialTime={0} onPlay={vi.fn()} onEnded={vi.fn()} onTimeUpdate={vi.fn()} onError={vi.fn()} />);
    const player = container.querySelector("wistia-player");
    if (!player) throw new Error("Missing Wistia player");
    Object.defineProperties(player, { currentTime: { value: 25, writable: true }, duration: { value: 100 } });
    act(() => { player.dispatchEvent(new Event("time-update")); });
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("25");
    act(() => { player.dispatchEvent(new Event("pause")); });
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("25");
    Reflect.set(player, "currentTime", 50);
    act(() => { player.dispatchEvent(new Event("play")); player.dispatchEvent(new Event("time-update")); });
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
    act(() => { player.dispatchEvent(new Event("ended")); });
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });

  it("starts with audio and restarts a silently playing message only on the initial invitation", () => {
    const { container } = render(<WistiaPlayer initialTime={0} onPlay={vi.fn()} onEnded={vi.fn()} onTimeUpdate={vi.fn()} onError={vi.fn()} />);
    const player = container.querySelector("wistia-player");
    if (!player) throw new Error("Missing Wistia player");
    const play = vi.fn();
    Object.defineProperties(player, { currentTime: { value: 40, writable: true }, muted: { value: true, writable: true }, paused: { value: false, writable: true }, volume: { value: 0, writable: true }, play: { value: play } });
    act(() => { player.dispatchEvent(new Event("api-ready")); });
    fireEvent.click(screen.getByRole("button", { name: "Toque para ouvir A mensagem da Madre Helena" }));
    expect(Reflect.get(player, "currentTime")).toBe(0);
    expect(Reflect.get(player, "muted")).toBe(false);
    expect(Reflect.get(player, "volume")).toBe(1);
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Toque para ouvir")).toBeNull();
    Reflect.set(player, "currentTime", 60);
    fireEvent.click(screen.getByRole("button", { name: "Retomar mensagem" }));
    expect(Reflect.get(player, "currentTime")).toBe(60);
  });

  it("reads actual player time and duration and unlocks with 40 seconds remaining, not 40.1", () => {
    let shown = false;
    const onTimeUpdate = vi.fn((seconds: number, duration: number) => {
      shown = offerStateAfterProgress(shown, seconds, duration);
    });
    const { container } = render(<WistiaPlayer initialTime={0} onPlay={vi.fn()} onEnded={vi.fn()} onTimeUpdate={onTimeUpdate} onError={vi.fn()} />);
    const player = container.querySelector("wistia-player");
    if (!player) throw new Error("Missing Wistia player");
    Object.defineProperties(player, { currentTime: { value: 20, writable: true }, duration: { value: 300 } });
    act(() => { player.dispatchEvent(new Event("time-update")); });
    expect(shown).toBe(false);
    Reflect.set(player, "currentTime", 250);
    act(() => { player.dispatchEvent(new Event("time-update")); });
    expect(shown).toBe(false);
    Reflect.set(player, "currentTime", 259.9);
    act(() => { player.dispatchEvent(new Event("time-update")); });
    expect(shown).toBe(false);
    Reflect.set(player, "currentTime", 260);
    act(() => { player.dispatchEvent(new Event("time-update")); });
    expect(shown).toBe(true);
    expect(onTimeUpdate).toHaveBeenLastCalledWith(260, 300);
    expect(offerStateAfterProgress(shown, 0, 300)).toBe(true);
  });

  it("restores playback on api-ready and handles the official end only once", () => {
    const onEnded = vi.fn();
    const { container } = render(<WistiaPlayer initialTime={80} onPlay={vi.fn()} onEnded={onEnded} onTimeUpdate={vi.fn()} onError={vi.fn()} />);
    const player = container.querySelector("wistia-player");
    if (!player) throw new Error("Missing Wistia player");
    Object.defineProperty(player, "currentTime", { value: 0, writable: true });
    act(() => { player.dispatchEvent(new Event("api-ready")); });
    expect(Reflect.get(player, "currentTime")).toBe(80);
    act(() => {
      player.dispatchEvent(new Event("ended"));
      player.dispatchEvent(new Event("ended"));
    });
    expect(onEnded).toHaveBeenCalledTimes(1);
    expect(offerStateAfterProgress(false, 0, 0, true)).toBe(true);
  });

  it("keeps the offer hidden at the start or without a valid duration", () => {
    expect(offerStateAfterProgress(false, 0, 300)).toBe(false);
    expect(offerStateAfterProgress(false, 20, 0)).toBe(false);
    expect(offerStateAfterProgress(false, 250, Number.NaN)).toBe(false);
    expect(offerStateAfterProgress(false, 559.9, 600)).toBe(false);
    expect(offerStateAfterProgress(false, 560, 600)).toBe(true);
  });
});