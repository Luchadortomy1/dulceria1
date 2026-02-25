// Minimal IndexedDB helper for offline storage
const dbPromise = new Promise((resolve, reject) => {
  const request = indexedDB.open('miDB', 1)

  request.onupgradeneeded = (event) => {
    const db = event.target.result
    if (!db.objectStoreNames.contains('datos')) {
      db.createObjectStore('datos', { keyPath: 'id' })
    }
  }

  request.onsuccess = () => {
    resolve(request.result)
  }

  request.onerror = () => {
    reject(request.error)
  }
})

export async function guardarDato(dato) {
  const db = await dbPromise
  return new Promise((resolve, reject) => {
    const tx = db.transaction('datos', 'readwrite')
    const store = tx.objectStore('datos')
    const addRequest = store.put(dato)

    addRequest.onsuccess = () => resolve(dato)
    addRequest.onerror = () => reject(addRequest.error)
  })
}

export async function obtenerDatos() {
  const db = await dbPromise
  return new Promise((resolve, reject) => {
    const tx = db.transaction('datos', 'readonly')
    const store = tx.objectStore('datos')
    const allData = store.getAll()

    allData.onsuccess = () => resolve(allData.result)
    allData.onerror = () => reject(allData.error)
  })
}
