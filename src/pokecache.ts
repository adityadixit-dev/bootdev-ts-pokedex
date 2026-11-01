export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(intervalInMS: number) {
    this.#interval = intervalInMS;
    this.#startReapLoop();
  }

  add<T>(key: string, val: T) {
    this.#cache.set(key, { createdAt: Date.now(), val: val });
  }
  get<T>(key: string): T | undefined {
    const expVal = this.#cache.get(key);
    if (!expVal) {
      return undefined;
    }
    return expVal.val;
  }

  #reap() {
    for (const [key, value] of this.#cache) {
      const timeInCache = Date.now() - value.createdAt;
      if (timeInCache > this.#interval) {
        console.log(`deleting ${key}`);
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval);
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
