// Год в подвале сайта
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();



const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (formNote) {
      formNote.textContent = 'Форма пока не работает.';
      formNote.classList.add('form-note-visible');
    }
  });
}
