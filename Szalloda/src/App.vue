<script setup>
import ReceptionManager from './components/ReceptionManager.vue';
import SzobakListaz from './components/SzobakListaz.vue';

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
            <a class="btn btn-light">Új foglalás</a>
          </li>
        </div>
      </ul>
      <div class="hero d-flex p-5">
        <div class="herocim me-5">
          <h2>Minden foglalás. <br><span>Egy helyen.</span></h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet libero cum doloremque laborum quis
            consequatur ad voluptatem deserunt</p>
        </div>
        <div class="d-flex hardoboz">
          <div class="egydoboz">
            <p>0</p>
            <p>szoba</p>
          </div>
          <div class="egydoboz">
            <p>0</p>
            <p>foglalás</p>
          </div>
          <div class="egydobozutolso ">
            <p>0</p>
            <p>szabad most</p>
          </div>
        </div>
      </div>
    </nav>
  </header>
  <main>
    <section class="p-5">
      <h2>Szobák elérhetősége</h2>
      <ReceptionManager />
    </section>
  </main>
  <footer>
    <p class="text-center p-5">Minden jog fenntartva!</p>
  </footer>
</template>

<style scoped>
nav {
  background-color: #14372F;
}
.nav-link,
.hero {
  color: #fff;
}
o {
  background-color: #14372F;
}
.hardoboz {
  border: #fff solid 2px;
  border-radius: 10px;

}
.egydoboz {
  border-right: #fff 2px solid;
}

.egydoboz,
.egydobozutolso {
  padding: 10%;
}

.h2 {
  font-style: italic;
}

span {
  color: #E4C590;
}
</style>