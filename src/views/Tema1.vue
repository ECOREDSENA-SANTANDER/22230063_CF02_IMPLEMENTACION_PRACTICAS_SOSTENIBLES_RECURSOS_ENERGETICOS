<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Fundamentos de la auditoría y gestión

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/1.png')
      .col-lg-7
        .row.g-0.align-items-center.mb-4
          .col-auto.foto-pc(data-aos="fade-right")
            img.img-t.d-block(src='@/assets/curso/tema1/2.svg')
          .col.ps-lg-3(data-aos="fade-left")
            p.mb-0 a auditoría y la gestión energética constituyen herramientas fundamentales para la optimización del uso de los recursos energéticos en las organizaciones, ya que permiten comprender de manera integral cómo se consume la energía, dónde se presentan las mayores pérdidas y qué acciones pueden implementarse para mejorar el desempeño energético. Estos fundamentos proporcionan el marco conceptual y metodológico necesario para la toma de decisiones informadas, orientadas a la eficiencia, la sostenibilidad y la competitividad.
        p.mb-0 En este contexto, la auditoría energética (AE) se define como un examen sistemático, estructurado y detallado de las instalaciones, equipos o procesos de una entidad, cuyo objetivo principal es identificar los flujos de energía y detectar oportunidades de mejora que permitan reducir el consumo, los costos asociados y el impacto ambiental. La auditoría energética actúa como un vínculo entre el análisis del consumo reflejado en la facturación energética y la formulación e implementación de soluciones técnicas y de gestión que generen ahorros reales y sostenibles.

    .titulo.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Tipos de auditoría energética

    p.mb-5(data-aos="fade-left") El alcance de la auditoría energética debe definirse desde la etapa inicial, considerando los recursos disponibles y la complejidad del proceso productivo. Con base en estos criterios, se establecen los siguientes tipos de auditoría energética:

    .row.justify-content-center.align-items-start.mb-5(data-aos="fade-right")
      .col-lg-8
        AcordionA.press(tipo="b" clase-tarjeta="tarjeta tarjeta--grey")
          .row.align-items-center(titulo="AE preliminar (o de recorrido)")
            .col-lg-12
              ul.lista-ul.mb-0
                li.d-flex.mb-4
                  i.fas.fa-angle-right
                  p.mb-0 #[b Alcance:] es un análisis rápido y de bajo costo. Utiliza principalmente la información histórica de facturas y una inspección visual de las instalaciones.
                li.d-flex.mb-0
                  i.fas.fa-angle-right
                  p.mb-0 #[b Objetivo:] identificar las áreas de alto consumo y las oportunidades “obvias” o de bajo costo (ejemplo: corregir fugas, apagar luces). Sirve para justificar la necesidad de una auditoría más profunda.
          .row.align-items-center(titulo="AE detallada (o completa)")
            .col-lg-12
              ul.lista-ul.mb-0
                li.d-flex.mb-4
                  i.fas.fa-angle-right
                  p.mb-0 #[b Alcance:] es un estudio exhaustivo que incluye mediciones en tiempo real, análisis térmicos, de calidad de la energía y simulaciones. Requiere el uso de instrumentos especializados.
                li.d-flex.mb-0
                  i.fas.fa-angle-right
                  p.mb-0 #[b Objetivo:] determinar el perfil de consumo exacto de los equipos individuales, identificar las causas raíz de la ineficiencia (ejemplo: bajo factor de potencia, motores sobredimensionados) y calcular con alta precisión el potencial de ahorro y los indicadores financieros (VAN, TIR) de las medidas correctivas.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/3.png')

    .titulo.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Fases de la auditoría energética detallada

    p.mb-4(data-aos="fade-left") Una AE detallada se ejecuta a través de un proceso riguroso:

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-10
        PasosA.color-primario.mb-0(tipo="n")
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-7
              h4 Recolección de datos históricos
              p.mb-0 Recopilación de facturas (12 a 36 meses), planos de distribución, inventario de equipos y cronogramas de operación.
            .col-lg-5.cel
              figure
                img(src='@/assets/curso/tema1/4.png')
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-5.cel
              figure
                img(src='@/assets/curso/tema1/5.png')
            .col-lg-7.text-start
              h4 Determinación de la línea base
              p.mb-0 #[b Concepto:] la línea base es el perfil de consumo histórico de referencia normalizado (ajustado por factores externos no controlables, como la producción o el clima).

    .row.fondo1.p-4.p-lg-4.p-md-4.mb-5(data-aos="fade-down")
      .col-lg-12
        
        .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
          .col-lg-6
            .titulo-sexto.mb-4
              h5 Figura 1. 
              | Línea base de consumo de energía
            .bg2.mb-0.p-4
              img(src='@/assets/curso/tema1/6.svg', alt='Gráfica de ahorro energético que compara la energía de referencia, calculada y medida antes y después de implementar medidas de ahorro energético.')
            figcaption #[b Fuente:] Adaptado de Ejemplo conceptual de línea base energética para estimar ahorros, por J.M. Gómez Inguanzo, 2018, SinceO2.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12 
        .tarjetaf.p-4.mb-0
          SlyderA(tipo="b")
            .row.justify-content-center.align-items-center.p-0.p-lg-4
              .col-lg-6.mb-lg-0.mb-4
                h4.mb-4 Mediciones e instrumentación
                p.mb-0 Esta etapa comprende la recolección de información técnica mediante el uso de instrumentos especializados que permiten caracterizar el comportamiento energético de los sistemas evaluados. Se emplean analizadores de redes eléctricas para registrar variables como la potencia activa, reactiva y el factor de potencia, fundamentales para identificar ineficiencias eléctricas. Adicionalmente, se utilizan cámaras termográficas para detectar pérdidas de energía asociadas a aislamientos deficientes en calderas, sobrecalentamientos en equipos eléctricos o fallas incipientes en conexiones. De manera complementaria, se realizan mediciones puntuales de caudales, temperaturas y niveles de iluminación, con el fin de obtener una visión integral del desempeño energético de los procesos y las instalaciones.
              .col-lg-5.col-md-8.col-10
                img.mb-0(src="@/assets/curso/tema1/7.png")
            .row.justify-content-center.align-items-center.p-0.p-lg-4
              .col-lg-6.mb-lg-0.mb-4
                h4.mb-4 Análisis y elaboración de medidas
                p.mb-0 A partir de los datos obtenidos en las mediciones, se realiza un análisis detallado que permite clasificar los equipos y procesos según su nivel de consumo energético. En esta fase se aplica el principio 80/20, identificando aquellos usos finales que concentran la mayor proporción del consumo total y que, por tanto, representan las principales oportunidades de mejora. Con base en este análisis, se formulan medidas técnicas y de gestión orientadas a optimizar el desempeño energético, reducir costos operativos y minimizar los impactos ambientales asociados al consumo de energía.
              .col-lg-5.col-md-8.col-10
                img.mb-0(src="@/assets/curso/tema1/8.png")
            .row.justify-content-center.align-items-center.p-0.p-lg-4
              .col-lg-6.mb-lg-0.mb-4
                h4.mb-4 Informe y plan de acción
                p.mb-0 El proceso culmina con la elaboración de un informe técnico que consolida los resultados del análisis energético. Este documento incluye el cálculo del ahorro potencial de energía, la estimación de la reducción de emisiones de CO#[sub 2], el detalle de la inversión requerida y la evaluación financiera de cada medida propuesta. Asimismo, se estructura un plan de acción priorizado, que facilita la toma de decisiones y orienta la implementación de las acciones de mejora de manera ordenada, viable y alineada con los objetivos de sostenibilidad de la organización.
              .col-lg-5.col-md-8.col-10
                img.mb-0(src="@/assets/curso/tema1/9.png")

    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-right")
      .col-auto.ps-lg-3.pe-lg-0.ps-0.pe-0
        .subtitulo
      .col.ps-lg-0
        .ssu.p-lg-2.p-3.pe-lg-4.ps-lg-4.pe-md-4.ps-md-4.pe-4.ps-4
          h4.mb-0 Ejemplo práctico: determinación de la línea base y ahorro potencial

    p.mb-5(data-aos="fade-left") El siguiente ejemplo se centra en la sustitución de luminarias, una de las medidas de eficiencia más comunes, y muestra cómo se utiliza la línea base para cuantificar la oportunidad de ahorro.

    AcordionA.activ(tipo="a" clase-tarjeta="tarjeta tarjeta--azull").mb-0(data-aos="fade-left")
      .row.justify-content-center.align-items.p-0(titulo="Contexto del caso (fase de recolección de datos)")
        .col-lg-11.mb-0
          p.mb-4 Una empresa industrial desea evaluar la viabilidad de reemplazar 300 luminarias fluorescentes T8 de 70 W (incluyendo balasto) por luminarias LED de 30 W en su área de producción.
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-6
              .titulo-sexto
                h5 Tabla 1. 
                | Parámetros operativos del sistema de iluminación
              .tabla-a.peq
                table
                  thead
                    tr
                      th Parámetro
                      th Valor
                  tbody
                    tr
                      td.gr Horas de operación (H):
                      td.gr 12 horas/día
                    tr
                      td.bl Días de operación (D):
                      td.bl 25 días/mes
                    tr
                      td.gr Costo unitario promedio (CU):
                      td.gr 550 COP/kWh
                    tr
                      td.bl Número de luminarias (N):
                      td.bl 300 unidades
      .row.justify-content-center.align-items-center.p-0(titulo="Determinación de la línea base (consumo actual)")
        .col-lg-11.mb-0
          p.mb-4 La línea base (LB) se establece calculando el consumo y el costo mensual de la situación sin intervención (la tecnología actual).
          p.mb-3 #[b Cálculo de consumo de la línea base (C#[sub LB])]
          p.mb-4 La potencia de la tecnología antigua es #[b P#[sub antigua] = 70  W = 0.070 kW]  
          p.mb-3 #[b Consumo mensual total (kWh):]
          .row.justify-content-center.align-items-center.mb-5
            .col-lg-8.text-center
              ul.lista-ul.mb-4
                li.d-flex.mb-0
                  i.fas.fa-star
                  p.mb-0 Ecuación y desarrollo de ejercicio para cálculo de consumo mensual
              p.mb-3 C#[sub LB] = P#[sub antigua]  x  N  x  H  x  D
              p.mb-3 C#[sub LB]= 0.070 k W  x 300 unidades x 12 h/día x 25 días/mes
              p.mb-0 C#[sub LB] = 6.300 kWh/mes
          p.mb-3 #[b Costo mensual de la línea base (COP):]
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-8.text-center
              ul.lista-ul.mb-4
                li.d-flex.mb-0
                  i.fas.fa-star
                  p.mb-0 Ecuación y desarrollo de ejercicio para cálculo de costo mensual
              p.mb-3 Costo actual = C#[sub LB]  x  CU 
              p.mb-3 Costo actual = 6.300 kWh x 550 COP/kWh
              p.mb-0 Costo actual = 3.465.000 COP/mes
      .row.justify-content-center.align-items.p-0(titulo="Cálculo del consumo propuesto y ahorro potencial")
        .col-lg-11.mb-0
          h5.mb-4 Cálculo del consumo propuesto (C#[sub Propuesta])
          p.mb-0 La potencia de la tecnología LED es P#[sub propuesta] = 30  W = 0.030 kW
      .row.justify-content-center.align-items.p-0(titulo="Consumo mensual propuesto (kWh)")
        .col-lg-11.mb-0
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-8.text-center
              ul.lista-ul.mb-4
                li.d-flex.mb-0
                  i.fas.fa-star
                  p.mb-0 Cálculo del consumo energético mensual propuesto
              p.mb-3 #[b C]#[sub Propuesta] = #[b 0.030 kW x 300 unidades x 12 h/día x 25 días/mes]
              p.mb-5 #[b C]#[sub Propuesta] = #[b 2.700 kWh/mes]
              ul.lista-ul.mb-4
                li.d-flex.mb-0
                  i.fas.fa-star
                  p.mb-0 Cálculo del ahorro energético y económico mensual
              p.mb-3.text-start #[b Cálculo del ahorro potencial]
              p.mb-4.text-start #[b 1. Ahorro de energía (kWh)]
              p.mb-3 #[b Ahorro kWh =] #[b C]#[sub LB]  #[b - C]#[sub Propuesta]
              p.mb-3 #[b Ahorro kWh = 6.300kWh - 2.700 kWh]
              p.mb-4 #[b Ahorro kWh = 3.600 kWh/mes]
              p.mb-3.text-start #[b 2. Ahorro económico (COP)]
              p.mb-3 #[b Ahorro COP = 3.600 kWh/mes x 550 COP/kWh]
              p.mb-0 #[b Ahorro COP = 1.980.000 COP/mes]


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
