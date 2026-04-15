class Waste {
  constructor(id, region, fill_level_percentage, last_collected) {
    this.id = id;
    this.region = region;
    this.fill_level_percentage = fill_level_percentage;
    this.last_collected = last_collected;
  }
}
module.exports = Waste;
