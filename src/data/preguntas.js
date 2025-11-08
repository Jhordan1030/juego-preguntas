export const preguntas = {
    texto: "¿Te gusta el café?",
    opciones: {
      sí: {
        texto: "¿Lo prefieres caliente?",
        opciones: {
          sí: { resultado: "Perfecto, eres un amante del café clásico." },
          no: { resultado: "Interesante, ¡el café frío también es genial!" },
        },
      },
      no: {
        texto: "¿Prefieres té?",
        opciones: {
          sí: { resultado: "Eres más de té entonces." },
          no: { resultado: "Parece que prefieres otras bebidas." },
        },
      },
    },
  };
  