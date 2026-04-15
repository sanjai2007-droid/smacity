class Electricity {
  constructor(id, grid, status, consumption_mw, timestamp) {
    this.id = id;
    this.grid = grid;
    this.status = status;
    this.consumption_mw = consumption_mw;
    this.timestamp = timestamp;
  }
}
module.exports = Electricity;
