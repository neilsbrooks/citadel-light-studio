// One instance per card. Keep it across target changes so an old in-flight
// service call still occupies the only dispatch slot until it settles.
export class Playback {
  #send;
  #report;
  #session = null;
  #timer = null;
  #busy = false;
  #pending = null;

  constructor(send, report) {
    this.#send = send;
    this.#report = report;
  }

  play(makeFrame, seconds = 0) {
    this.stop();
    // Cap at the browser's signed timer limit to avoid overflow to 1 ms.
    const delay = Number.isFinite(seconds) && seconds > 0
      ? Math.min(2147483647, Math.max(2000, Math.ceil(seconds * 1000)))
      : 0;
    const session = { makeFrame, delay };
    this.#session = session;
    this.#frame(session, 0);
  }

  stop() {
    this.#session = null;
    this.#pending = null;
    if (this.#timer !== null) clearTimeout(this.#timer);
    this.#timer = null;
  }

  #frame(session, step) {
    if (session !== this.#session) return;
    let commands;
    try {
      commands = session.makeFrame(step);
    } catch (error) {
      this.#fail(session, error);
      return;
    }
    // A frame builder may itself stop or replace playback.
    if (session !== this.#session) return;
    this.#pending = { session, step, commands };
    if (!this.#busy) void this.#drain();
  }

  async #drain() {
    this.#busy = true;
    try {
      while (this.#pending) {
        const { session, step, commands } = this.#pending;
        this.#pending = null;
        try {
          await this.#send(commands);
        } catch (error) {
          this.#fail(session, error);
          continue;
        }
        if (session !== this.#session) continue;
        if (!session.delay) {
          this.#session = null;
          continue;
        }
        // Start the full delay after acknowledgement. Never replay missed ticks.
        this.#timer = setTimeout(() => {
          if (session !== this.#session) return;
          this.#timer = null;
          this.#frame(session, step + 1);
        }, session.delay);
      }
    } finally {
      this.#busy = false;
    }
  }

  #fail(session, error) {
    if (session !== this.#session) return;
    this.stop();
    this.#report(error);
  }
}
