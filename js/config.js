/* =====================================================================
   t.techpoint — CONFIGURACIÓN
   Casi todo lo que vas a querer cambiar está en este archivo.
   (Los textos fijos del inicio y del footer están en index.html.)
   ===================================================================== */
window.SITE = {


  whatsappNumber: "5492223675045",

  instagramUrl: "https://www.instagram.com/t.techpointpc?bqrl=NXp5NDI3eTN1MHly",


  /* Mensaje del botón principal del inicio (no estaba definido en el brief). */
  heroMessage: "Hola! Quiero hacer una consulta.",

  /* Fotos de trabajos realizados. Guardalas en assets/img/ y completá:
     { src: "assets/img/trabajo-1.jpg", alt: "Descripción de la foto", caption: "Texto opcional" }
     Un item con src vacío se muestra como espacio reservado.
     Podés agregar o quitar items libremente (lo ideal: 3 a 5). */
  gallery: [
    { src: "", alt: "", caption: "" },
    { src: "", alt: "", caption: "" },
    { src: "", alt: "", caption: "" }
  ],

  /* Secciones de servicios. Para agregar una nueva, copiá un bloque entero
     y cambiá id, nav, tag, title, description, message y services.
     Iconos disponibles: "pc", "console", "tool". */
  sections: [
    {
      id: "pc",
      nav: "PC",
      tag: "PC",
      icon: "pc",
      title: "Mantenimiento y diagnóstico de PC",
      description: "Reviso tu compu y la dejamos en buen estado!.",
      message: "Hola! Quiero realizar un mantenimiento/diagnóstico de mi PC.",
      services: [
        {
          title: "Diagnóstico",
          description: "Tu compu anda lenta o no arranca? La reviso.",
          price: "$ 5.000",
          placeholder: false
        },
        {
          title: "Cambio de pasta térmica",
          description: "Se realiza un cambio de pasta termica (ARTIC MX-2).",
          price: "$ 30.000",
          placeholder: false
        },
         {
          title: "Limpieza completa",
          description: "Se sacan todos los componentes y se limpian uno por uno (el polvo acorta la vida de los mismos).",
          price: "$ 25.000",
          placeholder: false
        },
        {
          title: "Limpieza simple",
          description: "Se limpia todo por arriba.",
          price: "$ 12.000",
          placeholder: false
        },
        {
          title: "Re-Instalación",
          description: "Se instala el sistema operativo a pedido, mas leve configuración.",
          price: "$ 20.000",
          placeholder: false
        },
        {
          title: "Cambio de disco + instalación de sistema",
          description: "Se agrega o reemplaza un disco (que puede estar dañado o no) y se instala el sistema pedido.",
          price: "$ 25.000",
          placeholder: false
        },
        {
          title: "Combo de todo",
          description: "Nuevo disco + Sistema + Limpieza completa + Cambio de pasta termica.",
          price: "$ 70.000",
          placeholder: false
        },
        {
          title: "Combo de limpieza profunda + cambio de pasta termica",
          description: "Solo queres un mantenimiento? Tengo el combo perfecto.",
          price: "$ 45.000",
          placeholder: false
        },
      ]
    },
    {
      id: "ps3",
      nav: "PS3",
      tag: "PS3",
      icon: "console",
      title: "Mantenimiento y diagnóstico de PlayStation 3",
      description: "Revisamos tu PlayStation 3 para detectar el problema y mantenerla funcionando en buen estado.",
      message: "Hola! Quiero realizar un mantenimiento/diagnóstico de mi PS3.",
      services: [
        /* PLANTILLA: copiá desde "{" hasta "}," y pegala debajo para sumar otro servicio.
           Cada tarjeta es independiente: lo que escribas en una no afecta a las demás.
           - title, description: obligatorios.
           - price: opcional. Si lo dejás vacío ("") no se muestra.
           - placeholder: true muestra la etiqueta "Ejemplo editable". Borrá esa línea al cargar un servicio real. */
        {
          title: "Diagnóstico",
          description: "Reviso el problema de tu consola.",
          price: "$ 5.000",
          placeholder: false
        },{
          title: "Chipeo | HEN",
          description: "Instalacíon de sistemas de pirateria.",
          price: "$ 10.000",
          placeholder: false
        },{
          title: "Cambio de pasta térmica",
          description: "Cambio de pasta térmica (ARTIC MX-2).",
          price: "$ 30.000",
          placeholder: false
        },
        {
          title: "Limpieza profunda + pasta nueva",
          description: "Limpio todo los componentes y cambio la pasta térmica",
          price: "$ 40.000",
          placeholder: false
        }
      ]
    },
    {
      id: "ps4",
      nav: "PS4",
      tag: "PS4",
      icon: "console",
      title: "Mantenimiento y diagnóstico de PlayStation 4",
      description: "Revisamos tu PlayStation 4 para detectar el problema y mantenerla funcionando en buen estado.",
      message: "Hola! Quiero realizar un mantenimiento/diagnóstico de mi PS4.",
      services: [
        /* PLANTILLA: copiá desde "{" hasta "}," y pegala debajo para sumar otro servicio.
           Cada tarjeta es independiente: lo que escribas en una no afecta a las demás.
           - title, description: obligatorios.
           - price: opcional. Si lo dejás vacío ("") no se muestra.
           - placeholder: true muestra la etiqueta "Ejemplo editable". Borrá esa línea al cargar un servicio real. */
        {
          title: "Diagnóstico",
          description: "Se traba? No arranca? La reviso.",
          price: "$ 5.000",
          placeholder: false
        },
        {
          title: "Cambio de pasta térmica",
          description: "Cambio de pasta térmica.",
          price: "$ 30.000",
          placeholder: false
        },
        {
          title: "Limpieza profunda + Cambio de pasta",
          description: "Limpieza a fondo mas nueva pasta.",
          price: "$ 40.000",
          placeholder: false
        },
        {
          title: "Limpieza de lectora",
          description: "Cuando se traba, a veces la limpieza puede solucionarlo.",
          price: "$ 15.000",
          placeholder: false
        },
      ]
    }
  ]
};
