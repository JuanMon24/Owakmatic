import React from 'react'
import Button from '../atoms/Button'

const CopyCombinations = () => {
  const copyCombinations = () => {
    const contentDiv = document.querySelector(".cont-text")
    if (contentDiv) {
      const text = contentDiv.innerText

      navigator.clipboard.writeText(text).then(() => {
        alert("Texto copiado al portapapeles");
      })
      .catch((err) => {
        console.error("Error al copiar: ", err)
        alert("No se pudo copiar el texto");
      })
    }
  }
  return (
    <Button onClick={copyCombinations}>Copiar Texto</Button>
  )
}

export default CopyCombinations