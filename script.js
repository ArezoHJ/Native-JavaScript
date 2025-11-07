const apiKey = "47674260-9a0a2521cf0230160e7b64633";
const apiUrl = `https://pixabay.com/api/?key=${apiKey}&q=fashion&image_type=photo`;
async function fetchFashionData() {
     try { 
        const response = await fetch(apiUrl); 
        const data = await response.json();
        console.log(data); 
        displayFashionItems(data.hits); 
    } catch (error) { 
        console.error("Error fetching data:", error); 
    } 
}

 
function displayFashionItems(items) { 
    const gallery = document.getElementById("image-gallery"); 
    items.forEach(item => { 
        const galleryItem = document.createElement("div"); 
        galleryItem.className = "gallery-item"; 
        galleryItem.innerHTML = `<img src="${item.webformatURL}" alt="${item.tags}" />`; 
        gallery.appendChild(galleryItem); 
    }); 
} 
fetchFashionData();

function saveFavorite(item) { 
    let favorites = JSON.parse(localStorage.getItem("favorites")) || []; 
    favorites.push(item); 
    localStorage.setItem("favorites", JSON.stringify(favorites)); 
}