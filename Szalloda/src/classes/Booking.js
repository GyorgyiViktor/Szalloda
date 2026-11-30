export default class Booking {
  constructor(id, guestName, roomNumber, checkIn, checkOut, guestsCount) {
    this.id = id;                   
    this.guestName = guestName;     
    this.roomNumber = roomNumber;   
    this.checkIn = checkIn;        
    this.checkOut = checkOut;      
    this.guestsCount = guestsCount;
  }

  getNights() {
    const start = new Date(this.checkIn);
    const end = new Date(this.checkOut);
    const diffTime = end - start;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  overlapsWith(targetCheckIn, targetCheckOut) {
    return targetCheckIn < this.checkOut && targetCheckOut > this.checkIn;
  }
}