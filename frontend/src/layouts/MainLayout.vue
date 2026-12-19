<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />


        <q-toolbar-title> DEBUG NAVIGACIJA </q-toolbar-title>

        <div>JuriX v1.0</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label class="text-h6"> DEBUG NAVIGACIJA</q-item-label>
        <template v-for="item in menuItems" :key="item.label">
          <template v-if="item.header">
            <q-separator spaced />

            <q-item-label header>{{ item.header }}</q-item-label>
          </template>

          <q-item clickable :to="item.to" exact>
            <q-item-section avatar>
              <q-icon :name="item.icon" />
            </q-item-section>

            <q-item-section>
              <q-item-label>{{ item.label }}</q-item-label>
              <q-item-label caption>{{ item.caption }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>


<script setup>
import { captureStackTrace } from 'postcss/lib/css-syntax-error';
import { ref } from 'vue'

const menuItems = [
  {
    header: 'Navigacija',
    label: 'Početna',
    caption: 'IndexPage.vue',
    icon: 'home',
    to: '/'
  },
  {
    header: "Osoba",
    label: 'Prijava',
    caption: 'prijava.vue',
    icon: 'login',
    to: '/prijava'
  },
  {
    label: 'Registracija',
    caption: 'registracija_osoba.vue',
    icon: 'forum',
    to: '/registracija_o'
  },
  {
    label: 'Profil',
    caption: 'ProfilOsoba.vue',
    icon: 'person',
    to: '/profilOsoba'
  },
  {
    label: "Pristup",
    caption: "pristup.vue",
    icon: "lock",
    to: "/pristup"
  },
    {
    label: "rezervacija",
    caption: "rezervacija.vue",
    icon: "watch",
    to: "/rezervacija"
  },


  {
    header: 'Vozila',
    label: 'Registracija vozila',
    caption: 'Registracija_vozila.vue',
    icon: 'forum',
    to: '/registracija_v'
  },
  {
    label: 'Profil',
    caption: 'ProfilOsoba.vue',
    icon: 'person',
    to: '/ProfilAutomobil'
  }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
