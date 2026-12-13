<template>
  <q-page padding>
    <div>
      <h3 class="text-bold">REGISTRACIJA</h3>

      <q-input
        v-model="ime"
        filled
        label="Ime"
        outlined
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
        bg-color="blue-grey-2"
        filled
        type="date"
        label="Datum rođenja"
        maxlength="3"
      />
      <br />
      <q-select
        v-model="pozivniBroj"
        :options="drzave"
        option-value="kod"
        option-label="label"
        emit-value
        map-options
        outlined
        label="Država"
        bg-color="blue-grey-2"
        @update:model-value="ocistiBroj"
      />
      <q-input
        filled
        v-model="lokalniBroj"
        type="tel"
        label="Broj Telefona"
        bg-color="blue-grey-2"
        @update:model-value="ocistiBroj"
      />
      <br />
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
      <br />
      <q-btn color="primary" label="Prijava" @click="prijava()" />
    </div>
  </q-page>
</template>

<script setup>
import { ref } from "vue";

const lozinka_unos = ref("");
const lozinka_provjera = ref("");
const isPwd = ref(true);
const isPwdCheck = ref(true);
const email = ref("");
const ime = ref("");
const prezime = ref("");
const date = ref("");

const pozivniBroj = ref("+385"); 
const lokalniBroj = ref("");

function ocistiBroj(val) {
  lokalniBroj.value = val.replace(/\D/g, "").replace(/^0+/, "");
}

function prijava() {
  const puniBroj = pozivniBroj.value + lokalniBroj.value;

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
      puniBroj +
      "\nPassword: " +
      lozinka_provjera.value,
  );
}

const drzave = [
  { label: "🇭🇷 +385", kod: "+385" },
  { label: "🇸🇮 +386", kod: "+386" },
  { label: "🇧🇦 +387", kod: "+387" },
  { label: "🇷🇸 +381", kod: "+381" },
  { label: "🇦🇹 +43", kod: "+43" },
  { label: "🇩🇪 +49", kod: "+49" },
  { label: "🇮🇹 +39", kod: "+39" },
  { label: "🇭🇺 +36", kod: "+36" },
];
</script>
