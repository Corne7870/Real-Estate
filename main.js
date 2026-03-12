document.addEventListener('DOMContentLoaded', () => {
    // Property Data
    const properties = [
        {
            id: 1,
            title: "Azure Horizon Villa",
            price: "$12,500,000",
            location: "Bel Air, CA",
            beds: 6,
            baths: 8,
            sqft: "12,400",
            image: "assets/hero.png",
            type: "Villa",
            description: "A breathtaking architectural masterpiece offering panoramic views of the Los Angeles basin. This ultra-modern villa features a chef's kitchen, private cinema, and an infinity pool that blends seamlessly with the horizon."
        },
        {
            id: 2,
            title: "The Glass House",
            price: "$8,900,000",
            location: "Malibu, CA",
            beds: 4,
            baths: 5,
            sqft: "6,200",
            image: "assets/prop1.png",
            type: "Villa",
            description: "Experience coastal living at its finest. This Malibu retreat features floor-to-ceiling glass walls, sustainable materials, and private beach access. Perfectly designed for indoor-outdoor harmony."
        },
        {
            id: 3,
            title: "Serene Garden Estate",
            price: "$24,000,000",
            location: "Beverly Hills, CA",
            beds: 8,
            baths: 12,
            sqft: "18,900",
            image: "assets/prop2.png",
            type: "Estate",
            description: "An expansive traditional estate reimagined for modern luxury. Set on three acres of manicured gardens, this property includes a guest house, tennis court, and a 2,000-bottle wine cellar."
        }
    ];

    const propertyGrid = document.getElementById('property-grid');
    const modal = document.getElementById('property-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');

    // Function to Render Properties
    const renderProperties = (data) => {
        if (!propertyGrid) return;
        propertyGrid.innerHTML = '';
        data.forEach(prop => {
            const card = document.createElement('div');
            card.className = 'card fade-up visible'; // Added visible for filtered items
            card.innerHTML = `
                <div class="card-img" onclick="openModal(${prop.id})">
                    <img src="${prop.image}" alt="${prop.title}">
                </div>
                <div class="card-content">
                    <p class="card-price">${prop.price}</p>
                    <h3 class="card-title">${prop.title}</h3>
                    <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem;">${prop.location}</p>
                    <div class="card-info">
                        <span>${prop.beds} Beds</span>
                        <span>${prop.baths} Baths</span>
                        <span>${prop.sqft} Sq Ft</span>
                    </div>
                </div>
            `;
            propertyGrid.appendChild(card);
        });
    };

    renderProperties(properties);

    // Modal Logic
    window.openModal = (id) => {
        const prop = properties.find(p => p.id === id);
        if (!prop) return;

        modalBody.innerHTML = `
            <div class="modal-grid">
                <div>
                    <img src="${prop.image}" alt="${prop.title}" style="width: 100%; border-radius: 4px;">
                </div>
                <div>
                    <p style="text-transform: uppercase; color: var(--clr-accent); font-weight: 600; font-size: 0.8rem; margin-bottom: 0.5rem;">${prop.type}</p>
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${prop.title}</h2>
                    <p style="font-size: 1.5rem; color: var(--clr-primary); margin-bottom: 1.5rem;">${prop.price}</p>
                    <p style="color: var(--clr-text-muted); line-height: 1.8; margin-bottom: 2rem;">${prop.description}</p>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                        <div style="padding: 1rem; background: #f9f9f9;">
                            <p style="font-size: 0.7rem; text-transform: uppercase; color: #999;">Bedrooms</p>
                            <p style="font-weight: 600;">${prop.beds}</p>
                        </div>
                        <div style="padding: 1rem; background: #f9f9f9;">
                            <p style="font-size: 0.7rem; text-transform: uppercase; color: #999;">Bathrooms</p>
                            <p style="font-weight: 600;">${prop.baths}</p>
                        </div>
                        <div style="padding: 1rem; background: #f9f9f9;">
                            <p style="font-size: 0.7rem; text-transform: uppercase; color: #999;">Square Feet</p>
                            <p style="font-weight: 600;">${prop.sqft}</p>
                        </div>
                        <div style="padding: 1rem; background: #f9f9f9;">
                            <p style="font-size: 0.7rem; text-transform: uppercase; color: #999;">Location</p>
                            <p style="font-weight: 600;">${prop.location.split(',')[0]}</p>
                        </div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%;" onclick="alert('Inquiry started for ${prop.title}')">Inquire Now</button>
                </div>
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    modalClose.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // Filter Logic
    const searchBtn = document.querySelector('.search-bar button');
    if (searchBtn) {
        searchBtn.onclick = () => {
            const typeValue = document.querySelector('.search-bar select').value;
            let filtered = properties;
            
            if (typeValue !== 'All Types') {
                filtered = properties.filter(p => p.type === typeValue);
            }
            
            renderProperties(filtered);
            document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
        };
    }

    // Scroll Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // Sticky Header
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });
});
