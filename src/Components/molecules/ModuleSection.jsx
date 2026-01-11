import React, { useState } from "react";
import Button from "../atoms/Button";
import { cta } from "../../utils/js/cta";

const ModuleSelection = ({ onSelectCombination }) => {

  // Estados para gestionar la selección de módulos y combinaciones
  const [selectedButton, setSelectedButton] = useState(null);
  const [selectedCombination, setSelectedCombination] = useState("");

  /**
   * Maneja la selección de un botón principal de CTA
   * @param {string} buttonType - Tipo de botón CTA seleccionado
   */
  const handleButtonClick = (buttonType) => {
    // Actualiza el botón seleccionado y reinicia la combinación
    setSelectedButton(buttonType);
    setSelectedCombination("");
    onSelectCombination([])
  };

  /**
   * Maneja el cambio de selección en el dropdown de combinaciones
   * @param {Event} event - Evento de cambio del selector
   */
  const handleCombinationChange = (event) => {
    const combination = event.target.value;

    // Actualiza la combinación seleccionada
    setSelectedCombination(combination);

    // Notifica a Home la combinación seleccionada
    onSelectCombination(combination.split(" + "));
  };

  return (
    <>
      <p>Escoge los CTA para trabajar</p>
      {/* Botón para CTA Inicial */}
      <Button onClick={() => handleButtonClick("inicial")}>
        {cta.inicial.button}
      </Button>

      {/* Botón para CTA Final */}
      <Button onClick={() => handleButtonClick("final")}>
        {cta.final.button}
      </Button>

      {/* Botón para CTA Calificativo */}
      <Button onClick={() => handleButtonClick("calificativo")}>
        {cta.calificativo.button}
      </Button>

      {/* Dropdown para seleccionar combinaciones (solo si se ha seleccionado un botón) */}
      {selectedButton && (
        <select
          value={selectedCombination}
          onChange={handleCombinationChange}
          aria-label="Seleccionar combinación de CTA"
          >
          <option value="">Selecciona una combinación</option>
          {cta[selectedButton].combinations.map((combination, index) => (
            <option key={index} value={combination.join(" + ")}>
              {combination.join(" + ")}
            </option>
          ))}
        </select>
      )}
    </>
  );
};

export default ModuleSelection;