<template>
  <q-page padding>
    <div style="max-width: 450px; margin: 0 auto">
      <h3 class="text-bold q-mb-md">REGISTRACIJA</h3>

      <q-form class="q-gutter-y-md" @submit="registracija">
        <q-input
          v-model="ime"
          filled
          label="Ime"
          bg-color="blue-grey-2"
          :rules="[(v) => !!v.trim() || 'Unesite ime']"
        />

        <q-input
          v-model="prezime"
          filled
          label="Prezime"
          bg-color="blue-grey-2"
          :rules="[(v) => !!v.trim() || 'Unesite prezime']"
        />

        <q-input
          v-model="email"
          filled
          type="email"
          label="Email"
          bg-color="blue-grey-2"
          :rules="[(v) => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']"
        />

        <q-input
          v-model="date"
          filled
          type="date"
          label="Datum rođenja"
          bg-color="blue-grey-2"
        />

        <q-input
          v-model="brojTelefona"
          filled
          type="tel"
          inputmode="tel"
          label="Broj telefona"
          hint="Unesite pozivni broj države (npr. +385 91 123 4567)"
          bg-color="blue-grey-2"
          @update:model-value="ocistiBroj"
          :rules="[
            (v) => !!v.trim() || 'Unesite broj telefona',
            (v) => v.startsWith('+') || 'Broj mora započeti pozivnim brojem (npr. +385)'
          ]"
        />

        <q-input
          v-model="lozinka_unos"
          filled
          bg-color="blue-grey-2"
          :type="isPwd ? 'password' : 'text'"
          label="Lozinka"
          :rules="[(v) => v.length >= 6 || 'Najmanje 6 znakova']"
        >
          <template #append>
            <q-icon
              :name="isPwd ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="isPwd = !isPwd"
            />
          </template>
        </q-input>

        <q-input
          v-model="lozinka_provjera"
          filled
          bg-color="blue-grey-2"
          :type="isPwdCheck ? 'password' : 'text'"
          label="Potvrdi lozinku"
          :rules="[(v) => v === lozinka_unos || 'Lozinke se ne podudaraju']"
        >
          <template #append>
            <q-icon
              :name="isPwdCheck ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="isPwdCheck = !isPwdCheck"
            />
          </template>
        </q-input>

        <q-btn
          type="submit"
          color="primary"
          label="Registracija"
          class="full-width q-mt-lg"
          padding="sm xl"
        />
      </q-form>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const lozinka_unos = ref('')
const lozinka_provjera = ref('')
const isPwd = ref(true)
const isPwdCheck = ref(true)
const email = ref('')
const ime = ref('')
const prezime = ref('')
const date = ref('')
const brojTelefona = ref('')

// Dopušta '+' i znamenke, miče slova i ostale znakove
const ocistiBroj = (val) => {
  brojTelefona.value = String(val ?? '').replace(/[^\d+\s-]/g, '')
}

function registracija() {
  console.log(
    'ime: ' +
      ime.value +
      '\nprezime: ' +
      prezime.value +
      '\nemail: ' +
      email.value +
      '\ndatum rođenja: ' +
      date.value +
      '\nbroj telefona: ' +
      brojTelefona.value +
      '\nPassword: ' +
      lozinka_unos.value
  )
}
</script>