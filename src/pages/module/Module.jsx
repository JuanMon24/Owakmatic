import React from 'react'
import { useGlobalContext } from "../../../context/global.context"

const Module = () => {
    const { state } = useGlobalContext()
  const { data } = state
  const [editingModule, setEditingModule] = useState(null)
  return (
    <div>Module</div>
  )
}

export default Module