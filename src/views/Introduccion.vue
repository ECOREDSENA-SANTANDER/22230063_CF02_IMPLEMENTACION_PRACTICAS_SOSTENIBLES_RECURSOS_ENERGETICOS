<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/intro/1.png')
      .col-lg-7
        .row.g-0.align-items-center.mb-lg-5.mb-4
          .col-auto.foto-pc(data-aos="fade-right")
            img.img-t.d-block(src='@/assets/curso/intro/2.svg')
          .col.ps-lg-3(data-aos="fade-left")
            p.mb-0 Bienvenido al componente formativo “Acciones y estrategias de eficiencia energética”. El contenido del componente ha sido diseñado para proporcionar la información necesaria que permita aprovechar de manera óptima este programa de formación, presentando los objetivos de aprendizaje, la estructura de los contenidos, las actividades a desarrollar, los criterios de evaluación y los recursos de apoyo disponibles.
        p.mb-0 El componente se enfoca en la etapa clave de la proposición e implementación de soluciones, donde la eficiencia energética (EE) se consolida como un eje fundamental de la sostenibilidad, al convertir el ahorro de recursos en rentabilidad económica y en la reducción de impactos ambientales. El contenido se estructura para facilitar la transición del análisis a la acción, iniciando con los fundamentos de la auditoría energética (AE), la definición de la línea base de consumo y los objetivos de ahorro, y profundizando posteriormente en estrategias de intervención específicas por uso final en fuerza motriz, iluminación y climatización.

    .bg1.p-4.mb-5(data-aos="fade-left")
      .row.justify-content-center
        .col-lg-1
          img.img-t.img-a.mb-lg-0.mb-4(src='@/assets/curso/intro/3.svg')
        .col-lg-11
          p.mb-0 Finalmente, se aborda la etapa de evaluación y viabilidad económica, determinante para la toma de decisiones, mediante el cálculo de indicadores financieros como el valor actual neto (VAN), la tasa interna de retorno (TIR) y el período de recuperación (PR), y su articulación con los objetivos de sostenibilidad, como la reducción de emisiones de CO#[sub 2]. De esta manera, el aprendiz queda capacitado para formular una propuesta de valor integral que garantice la viabilidad técnica y financiera de las acciones de mejora.

    .row.justify-content-center.align-items-center(data-aos="fade-right")           
      .col-lg-12
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/SY6og-mgB0o?si=-8zbgvBG1UZI2S38" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. Acciones y estrategias de eficiencia energética

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
