<script setup>
import { ref, computed } from 'vue';
import Booking from '../classes/Booking.js';
import { initialRooms, initialBookings } from '../classes/InitialData.js';
import SzobakListaz from './SzobakListaz.vue';

const rooms = ref([...initialRooms]);
const bookings = ref([...initialBookings]);
const nextId = ref(6);

const editingId = ref(null);
const guestName = ref('');
const roomNumber = ref('');
const checkIn = ref('');
const checkOut = ref('');
const guestsCount = ref(1);

const errorMessage = ref('');
const successMessage = ref('');

const searchGuest = ref('');
const selectedRoomType = ref('');
const filterCheckIn = ref('');
const filterCheckOut = ref('');

const isRoomAvailable = (targetRoomNum, start, end, ignoreId = null) => {
  return !bookings.value.some(booking => {
    if (booking.id === ignoreId) return false;
    if (booking.roomNumber !== Number(targetRoomNum)) return false;
    return booking.overlapsWith(start, end);
  });
};

const validateForm = () => {
  if (!guestName.value.trim() || !roomNumber.value || !checkIn.value || !checkOut.value || !guestsCount.value) {
    return 'Minden mező kitöltése kötelező!';
  }
  if (checkIn.value >= checkOut.value) {
    return 'Az érkezés dátumának korábbinak kell lennie a távozásénál!';
  }
  const room = rooms.value.find(r => r.roomNumber === Number(roomNumber.value));
  if (!room) {
    return 'A kiválasztott szoba nem létezik!';
  }
  if (Number(guestsCount.value) < 1 || Number(guestsCount.value) > room.capacity) {
    return `A(z) ${room.roomNumber}-es szoba maximum ${room.capacity} főt tud fogadni!`;
  }
  if (!isRoomAvailable(room.roomNumber, checkIn.value, checkOut.value, editingId.value)) {
    return 'A szoba a megadott időszakban már foglalt!';
  }
  return null;
};

const resetForm = () => {
  editingId.value = null;
  guestName.value = '';
  roomNumber.value = '';
  checkIn.value = '';
  checkOut.value = '';
  guestsCount.value = 1;
};

const handleSubmit = () => {
  errorMessage.value = '';
  successMessage.value = '';

  const error = validateForm();
  if (error) {
    errorMessage.value = error;
    return;
  }

  if (editingId.value !== null) {
    const index = bookings.value.findIndex(b => b.id === editingId.value);
    if (index !== -1) {
      bookings.value[index] = new Booking(
        editingId.value,
        guestName.value.trim(),
        Number(roomNumber.value),
        checkIn.value,
        checkOut.value,
        Number(guestsCount.value)
      );
      successMessage.value = 'Foglalás sikeresen módosítva!';
    }
  } else {
    bookings.value.push(new Booking(
      nextId.value++,
      guestName.value.trim(),
      Number(roomNumber.value),
      checkIn.value,
      checkOut.value,
      Number(guestsCount.value)
    ));
    successMessage.value = 'Új foglalás sikeresen rögzítve!';
  }

  resetForm();
};

const startEdit = (booking) => {
  errorMessage.value = '';
  successMessage.value = '';
  editingId.value = booking.id;
  guestName.value = booking.guestName;
  roomNumber.value = booking.roomNumber;
  checkIn.value = booking.checkIn;
  checkOut.value = booking.checkOut;
  guestsCount.value = booking.guestsCount;
};

const handleCancel = () => {
  errorMessage.value = '';
  resetForm();
};

const deleteBooking = (id) => {
  errorMessage.value = '';
  if (confirm('Biztosan törölni szeretnéd ezt a foglalást?')) {
    bookings.value = bookings.value.filter(b => b.id !== id);
    if (editingId.value === id) resetForm();
    successMessage.value = 'Foglalás törölve!';
  }
};

const selectRoomForBooking = (selectedRoomNum) => {
  roomNumber.value = selectedRoomNum;
  if (filterCheckIn.value) checkIn.value = filterCheckIn.value;
  if (filterCheckOut.value) checkOut.value = filterCheckOut.value;
};

const filteredBookings = computed(() => {
  return bookings.value
    .filter(b => b.guestName.toLowerCase().includes(searchGuest.value.toLowerCase().trim()))
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn));
});

const filteredRoomsWithStatus = computed(() => {
  return rooms.value
    .filter(room => !selectedRoomType.value || room.type === selectedRoomType.value)
    .map(room => {
      let isAvailable = true;
      if (filterCheckIn.value && filterCheckOut.value && filterCheckIn.value < filterCheckOut.value) {
        isAvailable = isRoomAvailable(room.roomNumber, filterCheckIn.value, filterCheckOut.value);
      }
      return { room, isAvailable };
    });
});
</script>

<template>
  <div class="reception-manager">
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>

    <section id="szobak" class="mb-5">
      <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h2>Szobák elérhetősége</h2>
        <div class="d-flex gap-2 flex-wrap">
          <select v-model="selectedRoomType" class="form-select w-auto">
            <option value="">Minden szobatípus</option>
            <option value="egyágyas">Egyágyas</option>
            <option value="kétágyas">Kétágyas</option>
            <option value="lakosztály">Lakosztály</option>
          </select>
          <input v-model="filterCheckIn" type="date" class="form-control w-auto" />
          <input v-model="filterCheckOut" type="date" class="form-control w-auto" />
        </div>
      </div>

      <div class="row g-3">
        <div v-for="item in filteredRoomsWithStatus" :key="item.room.roomNumber" class="col-md-3">
          <SzobakListaz 
            :room="item.room" 
            :is-available="item.isAvailable" 
            @select-room="selectRoomForBooking"
          />
        </div>
      </div>
    </section>

    <!-- 2. ÚJ FOGLALÁS / MÓDOSÍTÁS ŰRLAP -->
    <section id="uj-foglalas" class="card p-4 mb-5 shadow-sm">
      <h3 class="mb-3">{{ editingId !== null ? 'Foglalás módosítása' : 'Új foglalás rögzítése' }}</h3>
      <form @submit.prevent="handleSubmit" class="row g-3">
        <div class="col-md-4">
          <label class="form-label">Vendég neve</label>
          <input v-model="guestName" type="text" class="form-control" placeholder="Pl. Kiss Péter" />
        </div>
        <div class="col-md-3">
          <label class="form-label">Szoba kiválasztása</label>
          <select v-model="roomNumber" class="form-select">
            <option value="" disabled>Válassz szobát...</option>
            <option v-for="room in rooms" :key="room.roomNumber" :value="room.roomNumber">
              {{ room.getDisplayName() }}
            </option>
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">Érkezés</label>
          <input v-model="checkIn" type="date" class="form-control" />
        </div>
        <div class="col-md-2">
          <label class="form-label">Távozás</label>
          <input v-model="checkOut" type="date" class="form-control" />
        </div>
        <div class="col-md-1">
          <label class="form-label">Fő</label>
          <input v-model="guestsCount" type="number" min="1" class="form-control" />
        </div>
        <div class="col-12 d-flex gap-2">
          <button type="submit" class="btn btn-success">
            {{ editingId !== null ? 'Módosítások mentése' : 'Foglalás rögzítése' }}
          </button>
          <button v-if="editingId !== null" type="button" @click="handleCancel" class="btn btn-secondary">
            Mégse
          </button>
        </div>
      </form>
    </section>

    <section id="foglalasok">
      <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h3>Aktuális foglalások</h3>
        <input v-model="searchGuest" type="text" class="form-control w-auto" placeholder="Keresés vendégnév alapján..." />
      </div>

      <div v-if="filteredBookings.length === 0" class="alert alert-info">
        Nincs a keresésnek megfelelő foglalás.
      </div>
      <div v-else class="table-responsive">
        <table class="table table-striped table-hover align-middle">
          <thead class="table-dark">
            <tr>
              <th>#ID</th>
              <th>Vendég neve</th>
              <th>Szobaszám</th>
              <th>Érkezés</th>
              <th>Távozás</th>
              <th>Éjszakák</th>
              <th>Vendégek</th>
              <th>Műveletek</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="booking in filteredBookings" :key="booking.id">
              <td>{{ booking.id }}</td>
              <td>{{ booking.guestName }}</td>
              <td>{{ booking.roomNumber }}. szoba</td>
              <td>{{ booking.checkIn }}</td>
              <td>{{ booking.checkOut }}</td>
              <td>{{ booking.getNights() }} éj</td>
              <td>{{ booking.guestsCount }} fő</td>
              <td>
                <button @click="startEdit(booking)" class="btn btn-sm btn-warning me-2">Szerkesztés</button>
                <button @click="deleteBooking(booking.id)" class="btn btn-sm btn-danger">Törlés</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>