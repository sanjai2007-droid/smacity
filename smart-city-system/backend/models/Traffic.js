// Mock Model representing DB structure
class Traffic {
  constructor(id, location, traffic_level, accidents, timestamp) {
    this.id = id;
    this.location = location;
    this.traffic_level = traffic_level;
    this.accidents = accidents;
    this.timestamp = timestamp;
  }
}
module.exports = Traffic;
