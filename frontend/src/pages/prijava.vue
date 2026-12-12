<template>
  <q-page padding>
    <div>
      <h3 class="text-bold">PRIJAVA</h3>

      <q-input
        v-model="email"
        filled
        type="email"
        label="Email"
        bg-color="blue-grey-2"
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

function prijava() {
  console.log("email: " + email.value + " \nPassword: " + password.value);
}
</script>
