const gate = document.querySelector('#gate');
gate.addEventListener('cancel', event => event.preventDefault());
gate.showModal();
document.querySelector('#yes').onclick = () => {
  gate.close();
  document.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
};
document.querySelector('#no').onclick = () => {
  document.body.replaceChildren();
  window.close();
  setTimeout(() => location.replace('about:blank'), 100);
};
document.querySelector('.tape').textContent = '✦   SONYA IS THE BOSS   ✦   NO EXPIRATION   ✦   ETERNAL PRIME CLUB   '.repeat(5);
for (const charm of document.querySelectorAll('.charms button')) {
  charm.onclick = () => {
    const message = charm.querySelector('span');
    message.hidden = !message.hidden;
    charm.setAttribute('aria-expanded', String(!message.hidden));
  };
}
