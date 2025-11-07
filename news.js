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
    for (let i=0; i < 3; i++) {
        const galleryItem = document.createElement("div"); 
        const gallery = document.getElementById("image-gallery");
        if (!gallery) {
            console.error('Element with id "image-gallery" not found!');
            return;
        }
        console.log(gallery); 
        galleryItem.className = "gallery-item"; 
        galleryItem.innerHTML = `<img src="${items[i].webformatURL}" alt="${items[i].tags}" />`; 
        gallery.appendChild(galleryItem); 
        items[i]; 
    }
    document.addEventListener("DOMContentLoaded", () => {
        fetchFashionData();
    });
     
} 
fetchFashionData();

function saveFavorite(item) { 
    let favorites = JSON.parse(localStorage.getItem("favorites")) || []; 
    favorites.push(item); 
    localStorage.setItem("favorites", JSON.stringify(favorites)); 
}



