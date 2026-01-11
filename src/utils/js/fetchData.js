export const fetchData = async () => {
  try {
    // const response = await fetch("/owakmatic_data.json");
    const dataUrl = import.meta.env.BASE_URL + 'owakmatic_data.json';
    const response = await fetch(dataUrl);
    if (!response.ok) {
      throw new Error("Error al obtener los módulos");
    }
    return await response.json();
  } catch (error) {
    console.error("Error al cargar el JSON:", error);
    return [];
  }
};