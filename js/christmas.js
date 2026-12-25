const naughtyList = document.getElementById('christmas-santas-list');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (naughtyList && 'IntersectionObserver' in window && !reducedMotion.matches) {
  const parchment = naughtyList.querySelector('.christmas-list-parchment');
  const cast = naughtyList.querySelectorAll('.christmas-list-santa, .christmas-list-elf');

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();

    // The default markup is complete. Only a supported, motion-enabled visit plays the reveal.
    naughtyList.classList.remove('christmas-list--pending');
    if (reducedMotion.matches) return;

    // Start the SVG pose cues at the same time as the CSS timeline.
    for (const character of cast) {
      character.src = character.src + '#cue';
    }
    naughtyList.classList.add('christmas-list--revealing');
  }, { threshold: 0.23 });

  naughtyList.classList.add('christmas-list--pending');
  observer.observe(parchment);

  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    naughtyList.classList.remove('christmas-list--pending', 'christmas-list--revealing');
  }, { once: true });
}

const christmasLetter = document.getElementById('christmas-letter');
const christmasLetterToggle = christmasLetter?.querySelector('.christmas-letter-toggle');
const christmasLetterMessage = document.getElementById('christmas-letter-message');
const christmasLetterInstruction = christmasLetterToggle?.querySelector('.christmas-letter-instruction');

if (christmasLetterToggle && christmasLetterMessage && christmasLetterInstruction) {
  christmasLetterToggle.addEventListener('click', () => {
    const isOpen = christmasLetterToggle.getAttribute('aria-expanded') !== 'true';
    christmasLetterToggle.setAttribute('aria-expanded', String(isOpen));
    christmasLetterMessage.hidden = !isOpen;
    christmasLetterInstruction.textContent = isOpen ? 'Close my letter' : 'Click to open';
    christmasLetter.classList.toggle('christmas-letter--open', isOpen);
  });

  // The complete letter is visible by default, including when this script cannot load.
  christmasLetterMessage.hidden = true;
  christmasLetterToggle.hidden = false;
}
