const URL_BASE = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';

export async function getMenu(){
    const res = await fetch(URL_BASE)
    if(!res.ok){
        throw new Error(`No se han podido cargar los datos de la API ${res.status}`)
    }
    
    const data = await res.json()
    console.log("API response: ", data)
    return data.meals;
}