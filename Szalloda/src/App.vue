<script setup>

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
      <div class="hero p-5 d-flex justify-content-between">
        <div class="p-3">
          <h2>Minden foglalás. <br>Egy helyen.</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet libero cum doloremque laborum quis
            consequatur ad voluptatem deserunt fugiat quam quo dicta voluptate vel suscipit enim, labore placeat
            voluptatum deleniti.</p>
        </div>
        <div class="d-flex">
          <div class="me-3">
            <p>0</p>
            <p>szoba</p>
          </div>
          <div class="me-3">
            <p>0</p>
            <p>foglalás</p>
          </div>
          <div class="me-3">
            <p>0</p>
            <p>szabad most</p>
          </div>
        </div>
      </div>
    </nav>
  </header>
  <main>
  </main>
  <footer>
    <p class="text-center p-5">Minden jog fenntartva!</p>
  </footer>
</template>

<style scoped>
nav{
  background-color: rgb(97, 122, 97);
}
.nav-link, .hero {
  color: #fff;
}
.hero{
  background-color: #3e503e;
}
</style>