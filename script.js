function iniciarCarrusel(trackId, dotsId) {
  const track = document.getElementById(trackId);
  const slides = track.querySelectorAll('.slide');
  const dotsContainer = document.getElementById(dotsId);
  let index = 0;

  function crearDots() {
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');

      dot.addEventListener('click', () => {
        index = i;
        actualizarCarrusel();
      });

      dotsContainer.appendChild(dot);
    });
  }

  function actualizarCarrusel() {
    track.style.transform = `translateX(-${index * 100}%)`;

    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
  }

  function siguiente() {
    index = (index + 1) % slides.length;
    actualizarCarrusel();
  }

  function anterior() {
    index = (index - 1 + slides.length) % slides.length;
    actualizarCarrusel();
  }

  crearDots();

  const carousel = track.closest('.carousel');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');

  prevBtn.addEventListener('click', anterior);
  nextBtn.addEventListener('click', siguiente);
}

iniciarCarrusel('virtualizacion-track', 'dots-virtualizacion');