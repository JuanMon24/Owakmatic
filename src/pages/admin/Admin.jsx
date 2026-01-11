import React, { useState } from "react";
import { useGlobalContext } from "../../context/global.context";
import ModuleSelection from "../../Components/molecules/ModuleSection";
import QuestionSection from "../../Components/organisms/QuestionsSection";
import ResultsSections from "../../Components/organisms/ResultsSection";
import Button from "../../Components/atoms/Button";

const Admin = () => {
  const { state } = useGlobalContext();
  const { data } = state;
  
  const [selectedModules, setSelectedModules] = useState([]);
  const [allCombinations, setAllCombinations] = useState([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [combinationsFinished, setCombinationsFinished] = useState(false);


  /**
   * Maneja la selección de módulos
   * @param {Array} combination - Nueva combinación seleccionada
   */
  const handleSelectCombination = (combination) => {
    setSelectedModules(combination);
    setSelectedSubcategory("");
    setAllCombinations([]);

    if (combination.length > 0) {
      setCurrentStep(2);
    }
  };

  /**
   * Genera todas las combinaciones posibles a partir de los módulos seleccionados
   * @param {Object} config
   * @param {string} config.promotionType
   * @param {string|number} config.promotionPercentage
   * @param {string} config.selectedSubcategory
   */
  const generateCombinations = ({ promotionType, promotionPercentage, selectedSubcategory }) => {
    if (!data) return;

    setSelectedSubcategory(selectedSubcategory);

    let valuesByModule = {};
    let parentCategoryOfSubcat = "";

    if (selectedSubcategory) {
      const subcatInfo = data.find((cat) => cat.SubCategoria === selectedSubcategory);
      if (subcatInfo) {
        parentCategoryOfSubcat = subcatInfo.Categoria;
      }
    }

    selectedModules.forEach((module) => {
      if (module === parentCategoryOfSubcat && selectedSubcategory) return;

      const matchedCategories = data.filter(
        (cat) => cat.Categoria === module && !cat.SubCategoria
      );

      if (matchedCategories.length > 0) {
        valuesByModule[module] = matchedCategories.flatMap(
          (cat) => cat.Opciones?.map((op) => op.Valor) || []
        );
      }
    });

    // Incluir promociones
    if (selectedModules.includes("Promoción")) {
      if (!promotionType || !promotionPercentage) {
        alert("Por favor, seleccione el tipo y porcentaje de la promoción.");
        return;
      }
      const promotionText =
        data.find((category) => category.Categoria === "Promoción")?.Opciones[0]?.Valor || "";
      valuesByModule["Promoción"] = [`${promotionText} ${promotionPercentage}% ${promotionType}`];
    }

    // Incluir subcategoría seleccionada
    if (selectedSubcategory) {
      const subcatData = data.find((cat) => cat.SubCategoria === selectedSubcategory);
      if (subcatData) {
        valuesByModule[selectedSubcategory] = subcatData.Opciones?.map((op) => op.Valor) || [];
      }
    }

    const allLists = selectedModules.map((module) =>
      module === parentCategoryOfSubcat && selectedSubcategory
        ? valuesByModule[selectedSubcategory]
        : valuesByModule[module] || []
    );

    const combinations = generateCombinationsRecursively(allLists);
    setAllCombinations(combinations);
  };

  /**
   * Genera combinaciones recursivamente
   * @param {Array[]} lists - Listas de opciones por módulo
   * @param {Array} prefix - Prefijo acumulado (default: [])
   * @returns {Array[]} - Lista de combinaciones generadas
   */
  const generateCombinationsRecursively = (lists, prefix = []) => {
    if (lists.length === 0) return [prefix];

    const [firstList, ...restOfLists] = lists;
    let combinations = [];

    firstList.forEach((item) => {
      combinations = combinations.concat(
        generateCombinationsRecursively(restOfLists, [...prefix, item])
      );
    });

    return combinations;
  };

   // Configuración para componentes hijos
  const resultConfig = {
    allCombinations,
    selectedModules,
    selectedSubcategory,
  };
  const questionConfig = {
    data,
    selectedModules,
    generateCombinations,
    setSelectedSubcategory,
  };

  return (
    <main>
      <header>
        <h1>Owakmatic</h1>
      </header>

      <nav className="wizard-progress">
        <div className={`step ${currentStep >= 1 ? "active" : ""}`}>
          <div className="circle">{currentStep > 1 ? "✔" : "1"}</div>
          <span>Módulos</span>
        </div>
        <div className={`line ${currentStep > 1 ? "filled" : ""}`}></div>
        <div className={`step ${currentStep >= 2 ? "active" : ""}`}>
          <div className="circle">{currentStep > 2 ? "✔" : "2"}</div>
          <span>Opciones</span>
        </div>
        <div className={`line ${currentStep > 2 ? "filled" : ""}`}></div>
        <div className={`step ${currentStep === 3 ? "active" : ""}`}>
          <div className="circle">
            {currentStep === 3 && combinationsFinished ? "✔" : "3"}
          </div>
          <span>Resultados</span>
        </div>
      </nav>

      {/* Paso 1: Selección de módulos */}
      {currentStep === 1 && (
        <section>
          <ModuleSelection onSelectCombination={handleSelectCombination} />
        </section>
      )}

      {/* Paso 2: Preguntas adicionales */}
      {currentStep === 2 && selectedModules.length > 0 && (
        <section>
          <QuestionSection config={questionConfig} onNext={() => setCurrentStep(3)} />
          <Button onClick={() => setCurrentStep(1)}>← Volver</Button>
        </section>
      )}

      {/* Paso 3: Resultados */}
      {currentStep === 3 && allCombinations.length > 0 && (
        <section>
          <ResultsSections config={resultConfig} onCombinationsExhausted={() => setCombinationsFinished(true)} />
          <Button onClick={() => setCurrentStep(2)}>← Volver</Button>
          <Button
            onClick={() => {
              setCurrentStep(1);
              setSelectedModules([]);
              setSelectedSubcategory("");
              setAllCombinations([]);
            }}
          >
            🔄 Reiniciar
          </Button>

        </section>
      )}
    </main>
  );
};

export default Admin;