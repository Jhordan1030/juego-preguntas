import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { preguntas } from "./data/preguntas";

export default function App() {
  const [nodo, setNodo] = useState(preguntas);
  const [historial, setHistorial] = useState([]);

  const manejarRespuesta = (respuesta) => {
    const siguiente = nodo.opciones?.[respuesta];
    if (!siguiente) return;

    setHistorial((prev) => [...prev, { pregunta: nodo.texto, respuesta }]);

    if (siguiente.resultado) {
      setNodo({ texto: siguiente.resultado, fin: true });
    } else {
      setNodo(siguiente);
    }
  };

  const reiniciar = () => {
    setNodo(preguntas);
    setHistorial([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white p-6">
      <motion.div
        key={nodo.texto}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.4 }}
        className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-white/20"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold mb-6 flex justify-center items-center gap-2">
          🎮 {nodo.fin ? "Resultado" : "Juego de Preguntas"}
        </h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={nodo.texto}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xl mb-8">{nodo.texto}</p>

            {!nodo.fin ? (
              <div className="flex justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => manejarRespuesta("sí")}
                  className="bg-green-400 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-green-500 transition"
                >
                  Sí
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => manejarRespuesta("no")}
                  className="bg-red-400 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-red-500 transition"
                >
                  No
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reiniciar}
                className="mt-6 bg-white text-purple-700 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 shadow-md transition"
              >
                🔁 Reiniciar
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {historial.length > 0 && (
        <div className="mt-6 text-sm text-white/90 bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl">
          <h3 className="font-semibold mb-2">🧾 Historial:</h3>
          <ul className="space-y-1">
            {historial.map((h, i) => (
              <li key={i}>
                <span className="text-white/70">{h.pregunta}</span> →{" "}
                <strong>{h.respuesta.toUpperCase()}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
