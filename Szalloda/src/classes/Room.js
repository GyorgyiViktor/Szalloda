export default class Room {
  constructor(roomNumber, type, capacity, pricePerNight) {
    this.roomNumber = roomNumber;       
    this.type = type;                   
    this.capacity = capacity;           
    this.pricePerNight = pricePerNight;
  }

  calculatePrice(nights) {
    return this.pricePerNight * nights;
  }

  getDisplayName() {
    return `${this.roomNumber}. szoba (${this.type}, max. ${this.capacity} fő) - ${this.pricePerNight} Ft/éj`;
  }
}