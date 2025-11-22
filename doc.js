
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link=>{
    link.addEventListener('mouseover',()=>{
        nav.style.backgroundColor = '#555';
     });
     link.addEventListener('mouseout',()=>{
        nav.style.backgroundColor = '#333';   
     });
});

const produits = document.querySelectorAll('.produit');

produits.forEach(produit => {
    produit.addEventListener('mouseover',() => {
        produit.style.transform = 'scale(1.1)';
    });
    produit.addEventListener('mouseout',() => {
        produit.style.transform = 'scale(1)';
    });
});

const span = document.querySelectorAll('.divspan1');

span.forEach(divspan1 => {
    divspan1.addEventListener('mouseover',() => {
        divspan1.style.transform = 'scale(1.1)';
    });
    divspan1.addEventListener('mouseout',() => {
        divspan1.style.transform = 'scale(1)';
    });
});

fetch('/api/produits')
    .then(response => response.json())
    .then(produits => {
        const produitsHtml = produits.map(produit => {
            return `
                <div class="produit">
                    <img src="${produit.image}" alt="${produit.nom}">
                    <h3>${produit.nom}</h3>
                    <p>${produit.description}</p>
                    <button>Acheter</button>
                </div>
            `;
        }).join('');
        document.querySelector('.produits').innerHTML = produitsHtml;
    });

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = document.querySelector('#nom').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, email, message }),
    })
    .then(response => response.json())
    .then(data => console.log(data));
});
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     