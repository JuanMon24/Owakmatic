import React, { useState, useEffect } from "react";
import Button from "../atoms/Button";
import CopyCombinations from "../molecules/CopyCombinations";

const ResultsSections = ({ config, onCombinationsExhausted }) => {
  // Destructuración de configuración
  const {
    allCombinations,
    selectedModules,
    selectedSubcategory,
  } = config;

  // Configuración de combinaciones aleatorias
  const randomCombinationsCount = 5;

  // Estados para gestionar combinaciones
  const [randomCombinations, setRandomCombinations] = useState([]);
  const [remainingCombinations, setRemainingCombinations] = useState(0);

  // Función para generar el texto dinámico correctamente
  const generateText = (modules, subcategory) => {
    return subcategory ? `${modules.join(" + ")} (${subcategory})` : modules.join(" + ");
  };

  /**
   * Selecciona combinaciones aleatorias de forma segura
   * @param {boolean} [isFirstSelection=false] - Indica si es la primera selección
   */
  const selectRandomCombinations = (isFirstSelection = false) => {
    if (allCombinations.length === 0) return;

    let availableCombinations = [...allCombinations];
    let selectedCombos = [];

    for (let i = 0; i < randomCombinationsCount && availableCombinations.length > 0; i++) {
      const randomIndex = Math.floor(Math.random() * availableCombinations.length);
      selectedCombos.push(availableCombinations.splice(randomIndex, 1)[0]);
    }

    // Actualización de estados
    setRandomCombinations(selectedCombos);

    // Ajuste del contador de combinaciones restantes
    if (isFirstSelection) {
      const initialRemaining = allCombinations.length - randomCombinationsCount;
      setRemainingCombinations(initialRemaining);
    } else {
      const updated = Math.max(remainingCombinations - randomCombinationsCount, 0);
      setRemainingCombinations(updated);
    
      if (updated === 0 && typeof onCombinationsExhausted === "function") {
        onCombinationsExhausted();
      }
    }
  };

  // Efecto para selección inicial de combinaciones
  useEffect(() => {
    if (allCombinations.length > 0) {
      selectRandomCombinations(true);
    }
  }, [allCombinations]);

  // No mostrar nada si no hay combinaciones
  if (allCombinations.length === 0) return null;

  return (
    <section>
      <h2>Combinaciones restantes: {remainingCombinations} / {allCombinations.length}</h2>
      <h2>Combinaciones Aleatorias</h2>

      <div className="cont-text">
        <p>{generateText(selectedModules, selectedSubcategory)}</p>
        <ul>
          {allCombinations.map((combo, index) => (
            <li key={index}>{combo.join(" + ")}</li>
          ))}
        </ul>
      </div>

      <CopyCombinations />

      {remainingCombinations > 0 && (
        <Button onClick={() => selectRandomCombinations()}>
          Replantear Mensajes
        </Button>
      )}
    </section>
  );
};

export default ResultsSections;