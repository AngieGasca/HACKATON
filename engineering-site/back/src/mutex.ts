export class Mutex {
  private _locked = false;
  private _waiters: Array<() => void> = [];

  async lock(): Promise<() => void> {
    const unlock = () => {
      const next = this._waiters.shift()
      if (next) next()
      else this._locked = false
    }
    if (!this._locked) {
      this._locked = true
      return unlock
    }
    return new Promise(resolve => {
      this._waiters.push(() => {
        this._locked = true
        resolve(unlock)
      })
    })
  }
}
