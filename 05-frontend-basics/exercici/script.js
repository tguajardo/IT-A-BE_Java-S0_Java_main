const pets = [
  {
    name: 'Luna',
    type: 'Perro',
    age: 3,
    description: 'Una perrita muy cariñosa que gusta de correr por el parque.',
  },
  {
    name: 'Milo',
    type: 'Gato',
    age: 5,
    description: 'Un gato tranquilo que gusta de dormir en el sofá.',
  },
  {
    name: 'Pipo',
    type: 'Conejo',
    age: 2,
    description: 'Un conejo curioso que siempre explora nuevos rincones.',
  },
];

const petList = document.querySelector('#pet-list');
const searchInput = document.querySelector('#search-input');
const clearSearchButton = document.querySelector('#clear-search');
const resultsCount = document.querySelector('#results-count');

function renderPetCard(pet, index) {
  return `
    <div class="card">
      <h2>${pet.name}</h2>

      <div class="pet-details hidden" id="details-${index}">
        <p><strong>Tipo:</strong> ${pet.type}</p>
        <p><strong>Edad:</strong> ${pet.age} años</p>
        <p>${pet.description}</p>
      </div>

      <button data-index="${index}">
        Ver más
      </button>
    </div>
  `;
}

function addButtonEvents() {
  const buttons = document.querySelectorAll('button[data-index]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.card').forEach((card) => card.classList.remove('selected'));

      const card = button.closest('.card');
      card.classList.add('selected');

      const index = button.dataset.index;
      const details = document.querySelector(`#details-${index}`);

      details.classList.toggle('hidden');

      button.textContent = details.classList.contains('hidden') ? 'Ver más' : 'Ver menos';
    });
  });
}

function renderPets(petsToRender) {
  petList.innerHTML = '';

  resultsCount.textContent = `Resultados encontrados: ${petsToRender.length}`;

  if (petsToRender.length === 0) {
    petList.innerHTML = `
      <p class="no-results">
        No se encontraron mascotas.
      </p>
    `;
    return;
  }

  petsToRender.forEach((pet, index) => {
    petList.innerHTML += renderPetCard(pet, index);
  });

  addButtonEvents();
}

searchInput.addEventListener('input', () => {
  const searchText = searchInput.value.toLowerCase();

  const filteredPets = pets.filter((pet) => pet.name.toLowerCase().includes(searchText));

  renderPets(filteredPets);
});

clearSearchButton.addEventListener('click', () => {
  searchInput.value = '';
  renderPets(pets);
});

renderPets(pets);
