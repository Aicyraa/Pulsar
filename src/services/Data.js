async function getData(signal) {
   try {
      const response = await fetch(
         'https://images-api.nasa.gov/search?q=nebula&year_start=2020&year_end=2026&page_size=17&media_type=image',
         { signal },
      )
      if (!response.ok)
         throw new Error(`HTTP Error: ${response.status}`)
      else return await response.json()
   } catch (e) {
      throw new Error(`Fetch Error: ${e}`)
   }
}

async function getImages(signal) {
   const data = await getData(signal)
   const filtered = data.collection.items.map(
      (data, index) => ({
         id: index,
         url: data.links[0].href,
         isClicked: false,
      }),
   )
   return filtered
}

export default getImages
