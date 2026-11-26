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

function renderPets(pets) {
  petList.innerHTML = '';

  pets.forEach((pet, index) => {
    petList.innerHTML += renderPetCard(pet, index);
  });

  const buttons = document.querySelectorAll('button');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const index = button.dataset.index;
      const details = document.querySelector(`#details-${index}`);

      details.classList.toggle('hidden');

      if (details.classList.contains('hidden')) {
        button.textContent = 'Ver más';
      } else {
        button.textContent = 'Ver menos';
      }
    });
  });
}

renderPets(pets);
