<template>
  <q-page padding>
    <div style="max-width: 450px">
      <h4 class="text-bold q-mb-md">Registracija vozila</h4>

      <q-form @submit="spremiVozilo" class="q-gutter-md">
        <!-- 1. REGISTRACIJA -->
        <div>
          <div class="text-subtitle2 text-bold q-mb-xs">Registracija</div>
          <q-input
            v-model="registracija"
            filled
            bg-color="blue-grey-2"
            placeholder="Npr. RI3322KR"
            :rules="[
              (v) => !!(v && v.trim()) || 'Unesite registracijsku oznaku',
              (v) => v.trim().length >= 3 || 'Neispravna registracijska oznaka',
            ]"
            mask="XXXXXXXXX"
          />
        </div>

        <!-- 2. MODEL VOZILA -->
        <div>
          <div class="text-subtitle2 text-bold q-mb-xs">Model vozila</div>
          <q-input
            v-model="model"
            filled
            bg-color="blue-grey-2"
            placeholder="Npr. VW Golf 7"
            @update:model-value="(val) => (model = val.toUpperCase())"
            :rules="[(v) => !!v.trim() || 'Unesite model vozila']"
          />
        </div>

        <!-- 3. GODINA PROIZVODNJE -->
        <div>
          <div class="text-subtitle2 text-bold q-mb-xs">Godina proizvodnje</div>
          <q-input
            v-model="god_proizvodnje"
            filled
            bg-color="blue-grey-2"
            placeholder="Npr. 2016"
            mask="####"
            :rules="[(v) => !!v || 'Unesite godinu proizvodnje']"
          />
        </div>

        <div>
          <div class="text-subtitle2 text-bold q-mb-xs">
            Fotografija prometne dozvole
          </div>

          <q-file
            v-model="slikaDokumenta"
            filled
            bg-color="blue-grey-2"
            accept="image/*"
            capture="environment"
            label="Uslikaj ili odaberi sliku"
            @update:model-value="prikaziPregledSlike"
          >
            <template #prepend>
              <q-icon name="photo_camera" />
            </template>
            <template #append v-if="slikaDokumenta">
              <q-icon
                name="close"
                class="cursor-pointer"
                @click.stop.prevent="obrisiSliku"
              />
            </template>
          </q-file>

          <div v-if="slikaPreview" class="q-mt-sm">
            <q-img
              :src="slikaPreview"
              style="max-height: 220px; border-radius: 8px"
              fit="contain"
              class="bg-grey-3"
            />
          </div>
        </div>

        <q-btn type="submit" color="primary" label="Spremi vozilo" />
      </q-form>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from "vue";

const registracija = ref("");
const model = ref("");
const god_proizvodnje = ref("");
const slikaDokumenta = ref(null);
const slikaPreview = ref(null);

function prikaziPregledSlike(file) {
  if (!file) {
    slikaPreview.value = null;
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    slikaPreview.value = e.target.result;
  };
  reader.readAsDataURL(file);
}

function obrisiSliku() {
  slikaDokumenta.value = null;
  slikaPreview.value = null;
}

function spremiVozilo() {
  console.log(
    "Registracija: " +
      registracija.value +
      "\nModel: " +
      model.value +
      "\nGodina proizvodnje: " +
      god_proizvodnje.value +
      "\nSlika priložena: " +
      (slikaDokumenta.value ? slikaDokumenta.value.name : "Nema slike"),
  );
}
</script>
