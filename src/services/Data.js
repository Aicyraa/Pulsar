async function getData() {
   try {
      const response = await fetch('https://images-api.nasa.gov/search?q=asteroid&year_start=2020&year_end=2026&page_size=30&media_type=image',)
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`)
      else return await response.json()
   } catch (e) {
      throw new Error(`Fetch Error: ${e}`)
   }
}

async function getImages() {
   const data = await getData()
   const filtered = data.collection.items.map(data => data.links[0].href)
   return filtered
}

export default getImages
