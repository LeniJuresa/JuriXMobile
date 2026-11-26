<template>
  <q-page padding>
    <!-- content -->
     <p>rezervacije</p>

     <!--  
     ## booking wizard (Odabir vozila). 

     Odabir vozila iz ProfilAutomobil.vue.
     Ako osoba ima jedno vozilo ovaj korak se preskaće. 

     ako osoba ima više od jednog vozila, potrebno je odabrati vozilo za rezervaciju. 

     Ukoliko osoba želi napraviti rezervaciju za više automobila, 
     nakon izrade prve rezervacije i ponovnog pokušaja rezerviranja za drugo vozilo, 
     prozor se otvara i onemogućava ponovni odabir već rezerviranog vozila.

     ## Booking wizard (Odabir vrste rada)

     nakon odabira vozila otvara se izbornik koji nudi unarpijed određen popis radova s preporučenim vremenskim prozorom 
     koji je u prosjeku potreban za odradu tog posla. (u slučaju odabira preporučenog vremena, osoba nije obavezna napraviti rad u to vrijeme nego mogu dodati više ili manje)
      npr
      | Custom: Odabir vremena bez preporuka i upis radova koji će se obavljati.
      | Promjena ulja: Preporučeno 1h. 
      | Promjena kočnica > Prednje/zanje/sve > samo polčice/pločice + diskovi: preporučeno vrijeme {ovisno o odabiru}. 
      | .....

     ## Booking wizard (Prikaz kalendara i odabir termina)

     odabir kategorije resursa (npr: Ako je dostupna dizalica/box) i željeni sat dolaska. 
     Prikaz kalendara s vremenskim slotovima. 

     ## prikaz specifikacija troškova i plaćanje 

     Transparentni izračun cijene najma boxa za određeni period s dodatcima. 
     (E-Račun)
    

     ## AKTIVNA REZERVACIJA 

     ako je rezervacija aktivna, otvara se opcija za prikaz pristupnog ključa. 
     Prilikom pritiska na taj butun otvara se pristup.vue kartica s podatcima o rezervaciji: 
     NEAKTIVNO
      | KOD/BARKOD koji je nedostupan do 10 minuta prije termina. 
      | Informacije o terminu: Registracija automobila, model, 
      | Vrijeme termina
      | <butun Dodaj u kalendar>
     AKTIVNO (10 minuta prije termina)
      | KOD/BARKOD koji je dostupan
      | Broj boxa za termin
      | informacije o terminu.
      | upute kako pristupiti... 


        
     
     
     
     
     
     -->
  </q-page>
</template>

<script setup>
//
</script>
