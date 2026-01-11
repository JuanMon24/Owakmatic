import React, { useState, useEffect } from "react";
import Button from "../atoms/Button";

const QuestionSection = ({ config, onNext }) => {

  // Destructuración de configuración
  const {
    selectedModules,
    data,
    generateCombinations,
    setSelectedSubcategory
  } = config;

  // Estados para gestionar promociones y subcategorías
  const [promotionType, setPromotionType] = useState("");
  const [promotionPercentage, setPromotionPercentage] = useState("");
  const [localSubcategory, setLocalSubcategory] = useState("");
  const [isGenerateDisabled, setIsGenerateDisabled] = useState(false);

  /**
   * Determina si hay módulos con promoción en la selección
   * @returns {boolean} Indica si hay módulos de promoción
   */
  const hasPromotion = selectedModules.includes("Promoción");

  /**
   * Determina si hay subcategorías en los módulos seleccionados
   * @returns {boolean} Indica si existen subcategorías
   */
  const hasSubcategory = selectedModules.some((module) => {
    const category = data.find((cat) => cat.Categoria === module);
    return category && category.SubCategoria;
  });

  // Efecto para habilitar el botón cuando cambian los módulos
  useEffect(() => {
    setIsGenerateDisabled(false);
  }, [selectedModules, promotionType, promotionPercentage, localSubcategory]);

  /**
   * Maneja la generación de combinaciones
   * Valida la información de promoción y subcategorías
   */
  const handleGenerateCombinations = () => {
    // Validación de promoción
    if (hasPromotion && (!promotionType || !promotionPercentage)) {
      alert("Por favor, seleccione el tipo y porcentaje de la promoción.");
      return;
    }

    // Genera combinaciones si la función está disponible
    if (typeof generateCombinations === "function") {
      generateCombinations({ promotionType, promotionPercentage, selectedSubcategory: localSubcategory });
      setIsGenerateDisabled(true);

      if (typeof onNext === "function") {
        onNext();
      }
    }
  };

  return (
    <section>
      <p>Seleccionaste estos módulos: {selectedModules.join(" + ")}</p>

      {/* Selector de subcategoría (si aplica) */}
      {hasSubcategory && (
        <select
          value={localSubcategory}
          onChange={(e) => {
            setLocalSubcategory(e.target.value);
            setSelectedSubcategory(e.target.value);
          }}
        >
          <option value="">Seleccione una subcategoría</option>
          {data
            .filter((cat) => selectedModules.includes(cat.Categoria) && cat.SubCategoria)
            .map((category) => (
              <option key={category.id} value={category.SubCategoria}>
                {category.SubCategoria}
              </option>
            ))}
        </select>
      )}

      {/* Inputs de promoción */}
      {hasPromotion && (
        <>
          <input
            type="number"
            placeholder="Ingrese porcentaje"
            value={promotionPercentage}
            onChange={(e) => setPromotionPercentage(e.target.value)}
          />
          <select value={promotionType} onChange={(e) => setPromotionType(e.target.value)}>
            <option value="">Seleccione tipo</option>
            <option value="Dto">Dto</option>
            <option value="OFF">OFF</option>
          </select>
        </>
      )}

      {!isGenerateDisabled && (
        <Button onClick={handleGenerateCombinations}>
          Generar Combinaciones
        </Button>
      )}
    </section>
  );
};

export default QuestionSection;