<template>
  <q-page padding>
    <div>
      <h3 class="text-bold">REGISTRACIJA</h3>

      <q-input v-model="ime" filled label="Ime" bg-color="blue-grey-2" />
      <br />
      <q-input
        v-model="prezime"
        filled
        label="Prezime"
        bg-color="blue-grey-2"
      />
      <br />
      <q-input
        v-model="email"
        filled
        type="email"
        label="Email"
        bg-color="blue-grey-2"
      />
      <br />
      <q-input
        v-model="date"
        bg-color="blue-grey-2"
        filled
        type="date"
        label="Datum rođenja"
      />
      <br />
      <q-input
        filled
        v-model="phone"
        label="Broj Telefona"
        bg-color="blue-grey-2"
        hint="+385 91 123 1234"
      />
      <br />
      <q-input
        v-model="password"
        filled
        bg-color="blue-grey-2"
        :type="isPwd ? 'password' : 'text'"
        label="Šifra"
      >
        <template #append>
          <q-icon
            :name="isPwd ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd = !isPwd"
          />
        </template>
      </q-input>

      <br />
      <q-btn color="primary" label="Prijava" @click="prijava()" />
    </div>
  </q-page>
</template>

<script setup>
import { ref } from "vue";

const password = ref("");
const isPwd = ref(true);
const email = ref("");
const ime = ref("");
const prezime = ref("");
const date = ref("");

const phone = ref("");

function prijava() {
  console.log(
    "ime: " +
      ime.value +
      "\nprezime: " +
      prezime.value +
      "\nemail: " +
      email.value +
      "\ndatum rođenja: " +
      date.value +
      "\nbroj telefona: " +
      phone.value +
      "\nPassword: " +
      password.value,
  );
}
</script>
