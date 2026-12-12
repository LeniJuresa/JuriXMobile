const routes = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      { path: "/", component: () => import("@/pages/IndexPage.vue") },
      {
        path: "rezervacija",
        component: () => import("@/pages/rezervacija.vue"),
      },
      { path: "pristup", component: () => import("@/pages/pristup.vue") },
      {
        path: "ProfilOsoba",
        component: () => import("@/pages/ProfilOsoba.vue"),
      },
      { path: "prijava", component: () => import("@/pages/prijava.vue") },
      {
        path: "registracija_o",
        component: () => import("@/pages/registracija_osoba.vue"),
      },
      {
        path: "registracija_v",
        component: () => import("@/pages/registracija_vozila.vue"),
      },
      {
        path: "ProfilAutomobil",
        component: () => import("@/pages/ProfilAutomobil.vue"),
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("@/pages/ErrorNotFound.vue"),
  },
];

export default routes;
