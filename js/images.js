const galleryImages = [
    {
        id: 1,
        src: 'images/IMG-20250804-WA0018.jpg',
       
        category: 'wedding'
    },
    {
        id: 2,
        src: 'images/IMG-20250804-WA0019.jpg',
        category: 'wedding'
    },
    {
        id: 3,
        src: 'images/IMG-20250804-WA0021.jpg',
        category: 'portrait'
    },
    {
        id: 4,
        src: 'images/IMG-20250804-WA0042.jpg',
       
        category: 'event'
    },
    {
        id: 5,
        src: 'images/IMG-20250804-WA0028.jpg',
    
        category: 'commercial'
    },
    {
        id: 6,
        src: 'images/IMG-20250804-WA0043.jpg',
      
        category: 'wedding'
    },
    {
        id: 7,
        src: 'images/IMG-20250804-WA0044.jpg',
       
        category: 'portrait'
    },
    {
        id: 8,
        src: 'images/IMG-20250804-WA0045.jpg',
        
        category: 'event'
    },
    {
        id: 9,
        src: 'images/IMG-20250804-WA0046.jpg',
        
        category: 'commercial'
    },
    {
        id: 10,
        src: 'images/IMG-20250804-WA0047.jpg',
       
        category: 'wedding'
    },
    {
        id: 11,
        src: 'images/IMG-20250804-WA0048.jpg',
      
        category: 'portrait'
    },
    {
        id: 12,
        src: 'images/IMG-20250804-WA0049.jpg',
       
        category: 'event'
    },
    {
        id: 13,
        src: 'images/IMG-20250804-WA0030.jpg',
        
        category: 'commercial'
    },
    {
        id: 14,
        src: 'images/IMG-20250804-WA0050.jpg',
       
        category: 'wedding'
    },
    {
        id: 15,
        src: 'images/IMG-20250804-WA0051.jpg',
        
        category: 'portrait'
    },
    {
        id: 16,
        src: 'images/IMG-20250804-WA0054.jpg',
     
        category: 'event'
    },
    {
        id: 17,
        src: 'images/IMG-20250804-WA0055.jpg',
       
        category: 'commercial'
    },
    {
        id: 18,
        src: 'images/IMG-20250804-WA0056.jpg',
    
        category: 'wedding'
    },
    {
        id: 19,
        src: 'images/IMG-20250804-WA0037.jpg',
    
        category: 'portrait'
    },
    {
        id: 20,
        src: 'images/IMG-20250804-WA0057.jpg',
    
        category: 'event'
    },
    {
        id: 21,
        src: 'images/IMG-20250804-WA0036.jpg',
       
        category: 'commercial'
    },
    {
        id: 22,
        src: 'images/IMG-20250804-WA0041.jpg',
       
        category: 'wedding'
    },
    {
        id: 23,
        src: 'images/IMG-20250804-WA0040.jpg',
       
        category: 'portrait'
    },
    {
        id: 24,
        src: 'images/IMG-20250804-WA0039.jpg',
       
        category: 'event'
    },
    {
        id: 25,
        src: 'images/IMG-20250804-WA0053.jpg',
      
        category: 'commercial'
    }
];


function getAllImages() {
    return galleryImages;
}


function filterImages(category) {
    if (category === 'all') {
        return galleryImages;
    }
    return galleryImages.filter(image => image.category === category);
}

function getImageById(id) {
    return galleryImages.find(image => image.id === parseInt(id));
}

function shuffleImages(images) {
    const shuffled = [...images];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}


function getRandomImages(count = 6) {
    const shuffled = shuffleImages(galleryImages);
    return shuffled.slice(0, count);
}


function getLatestImages(count = 6) {
    return galleryImages.slice(-count).reverse();
}


function searchImages(query) {
    const searchTerm = query.toLowerCase();
    return galleryImages.filter(image => 
        image.title.toLowerCase().includes(searchTerm) ||
        image.description.toLowerCase().includes(searchTerm) ||
        image.category.toLowerCase().includes(searchTerm)
    );
}


function getImageStats() {
    const stats = {
        total: galleryImages.length,
        wedding: 0,
        portrait: 0,
        event: 0,
        commercial: 0
    };
    
    galleryImages.forEach(image => {
        if (stats.hasOwnProperty(image.category)) {
            stats[image.category]++;
        }
    });
    
    return stats;
}

function imageExists(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });
}


async function loadImagesProgressively(images, container) {
    const loadPromises = images.map(async (image, index) => {
        const exists = await imageExists(image.src);
        if (exists) {
            setTimeout(() => {
                const imageElement = createImageElement(image);
                container.appendChild(imageElement);
                imageElement.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
            }, index * 100);
        }
    });
    
    await Promise.all(loadPromises);
}


function createImageElement(image) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.setAttribute('data-category', image.category);
    
    galleryItem.innerHTML = `
        <img src="${image.src}" alt="${image.title}" loading="lazy">
        <div class="gallery-overlay">
            <h3>${image.title}</h3>
            <p>${image.description}</p>
        </div>
    `;
    
  
    galleryItem.addEventListener('click', () => {
        openImageModal(image);
    });
    
    return galleryItem;
}


function openImageModal(image) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    if (modal && modalImage && modalTitle && modalDescription) {
        modalImage.src = image.src;
        modalImage.alt = image.title;
        modalTitle.textContent = image.title;
        modalDescription.textContent = image.description;
        modal.style.display = 'block';
        

        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}


function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}


if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getAllImages,
        filterImages,
        getImageById,
        shuffleImages,
        getRandomImages,
        getLatestImages,
        searchImages,
        getImageStats,
        imageExists,
        loadImagesProgressively,
        createImageElement,
        openImageModal,
        closeImageModal,
        galleryImages
    };
}
