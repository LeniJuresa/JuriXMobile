<template>
  <q-page padding>
    <div>
      <h3 class="text-bold">Registracija vozila</h3>
      <q-btn classic to="/">test</q-btn>
      <q-input
        v-model="model"
        filled
        type="string"
        @update:model-value="(val) => (model = val.toUpperCase())"
        label="Model vozila"
        bg-color="blue-grey-2"
      />
      <br />
      <q-input
        v-model="god_proizvodnje"
        filled
        type="int"
        label="Godina proizvodnje"
        bg-color="blue-grey-2"
      />
      <br />
      <q-input
        filled
        v-model="registracija"
        bg-color="blue-grey-2"
        label="Registracijska tablica"
        hint="Npr. RI-123-AB ili RI-1234-AB"
        @update:model-value="(val) => (registracija = val.toUpperCase())"
        maxlength="10"
        mask="AA NNNNNNNN"
      />

      <q-btn color="primary" label="Prijava" @click="butun()" />
    </div>
  </q-page>
</template>

<script setup>
import { ref } from "vue";

const registracija = ref("");
const god_proizvodnje = ref("");
const model = ref("");

function butun() {
  console.log(
    "tablica: " +
      registracija.value +
      "\ngodina proizvodnje: " +
      god_proizvodnje.value,
    "\nmodel: " + model.value
  );
}
</script>
