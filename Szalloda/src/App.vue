<script setup>
import { ref } from 'vue';
import SzobakListaz from './components/SzobakListaz.vue';

const foglalasAktiv = ref(false);

const aktival = () => {
  if (!foglalasAktiv.value) {
    foglalasAktiv.value = true;
  } else {
    foglalasAktiv.value = false
  }
}

</script>

<template>
  <header>
    <nav>
      <ul class="nav d-flex justify-content-between p-3">
        <li class="nav-item">
          <a class="nav-link active disabled fw-bolder">Harmónia</a>
        </li>
        <div class="d-flex flex-row fs-6">
          <li class="nav-item">
            <a class="nav-link " href="#">Szobák</a>
          </li>
          <li class="nav-item">
            <a class="nav-link " href="#">Foglalások</a>
          </li>
          <li class="nav-item">
            <a class="btn btn-light" @click="aktival">Új foglalás</a>
          </li>
        </div>
      </ul>
      <div class="hero d-flex justify-content-between align-items-center p-5">
        <div class="herocim">
          <h2>Minden foglalás. <br><span>Egy helyen.</span></h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Eveniet libero cum doloremque laborum quis consequatur
            ad voluptatem deserunt.
          </p>
        </div>

        <div class="hardoboz d-flex">
          <div class="egydoboz">
            <p>0</p>
            <p>szoba</p>
          </div>
          <div class="egydoboz">
            <p>0</p>
            <p>foglalás</p>
          </div>
          <div class="egydobozutolso">
            <p>0</p>
            <p>szabad most</p>
          </div>
        </div>
      </div>
    </nav>
  </header>
  <main>
    <section v-if="foglalasAktiv">
      <form class="p-5">
        <h2 class="mb-3 text-center border-bottom pb-3">Új foglalás rögzítése</h2>
        <div class="mb-3">
          <label class="form-label">Név: </label>
          <input type="text" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Szobaszám: </label>
          <input type="number" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Érkezés dátuma: </label>
          <input type="text" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Távozás dátuma: </label>
          <input type="text" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Vendégek száma: </label>
          <input type="number" class="form-control">
        </div>
        <button type="button" class="btn btn-success w-100">Rögzítés</button>
      </form>
    </section>
    <section class="p-5" v-else>
      <h2 class="mb-3">Szobák elérhetősége</h2>
      <SzobakListaz />
    </section>
  </main>
  <footer>
    <p class="text-center p-5">Minden jog fenntartva!</p>
  </footer>
</template>

<style scoped>
nav {
  background-color: #153F36;
}

.nav-link {
  color: #fff;
}

.hero {
  background-color: #153931;
  color: #fff;
  min-height: 350px;
  gap: 40px;
}

.herocim {
  flex: 1;
}

.herocim h2 {
  font-size: 42px;
  font-weight: bold;
  margin-bottom: 20px;
}

.herocim p {
  max-width: 450px;
  line-height: 1.6;
}

.hardoboz {
  border: 2px solid #fff;
  border-radius: 10px;
  flex-shrink: 0;
  overflow: hidden;
}

.egydoboz,
.egydobozutolso {
  padding: 25px 35px;
  text-align: center;
  min-width: 120px;
}

.egydoboz {
  border-right: 2px solid #fff;
}

.egydoboz p:first-child,
.egydobozutolso p:first-child {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 5px;
}

.egydoboz p:last-child,
.egydobozutolso p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    align-items: flex-start !important;
    padding: 30px !important;
  }

  .herocim h2 {
    font-size: 32px;
  }

  .hardoboz {
    width: 100%;
  }

  .egydoboz,
  .egydobozutolso {
    flex: 1;
    min-width: 0;
    padding: 20px 10px;
  }
}

.h2 {
  font-style: italic;
}

span {
  color: #E4C590;
}
</style>