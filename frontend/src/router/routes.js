const routes = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      { path: "", component: () => import("@/pages/IndexPage.vue") },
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
        path: "registracija",
        component: () => import("@/pages/registracija.vue"),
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
