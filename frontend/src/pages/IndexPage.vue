<template>
  <q-page class="flex flex-center bg-blue-grey-10" >
    <div>
      <h4 class="text-white ">Dobrodošli u <span class="juri">Juri</span><span class="x">X</span></h4>
      
    </div>
    <div class="flex flex-center q-gutter-sm">
      <q-btn unelevated rounded style="min-width: 80%" to="prijava" icon="login" color="grey-2" text-color="blue-grey-9" label="Prijava" />
      <q-btn unelevated rounded style="min-width: 80%" to="registracija_o" icon="email" color="grey-2" text-color="blue-grey-9" label="Registracija" />

      <q-btn unelevated rounded style="min-width: 80%" icon="help" color="blue-grey-7" label="Korisnička podrška" >
        <q-popup-proxy>
      <q-banner>
        <template #avatar>
          <q-icon name="error" color="primary" />
        </template>
        <p class="popup">Proba popup</p>
        <q-separator />
        <p>Pritiskom na ovaj butun otvara se opcija za broj telefona, poruku i ostalo...</p>

      </q-banner>
    </q-popup-proxy>
      </q-btn>
    </div>
  </q-page>
</template>

<style scoped>

.juri{
  font-weight: 700;
  font-style: italic;
}
.x {
  font-weight: 800;
  font-size: 40px;
  font-style: italic;
  color: red;
}

.popup {
  font-size: 30px;
  font-weight: 500;
}

</style>

<script setup>
//
</script>
