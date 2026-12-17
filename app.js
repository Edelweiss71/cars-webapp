const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }
const cars = [
  {brand: 'Toyota', model: 'Camry', year: 2022},
  {brand: 'Toyota', model: 'Corolla', year: 2021},
  {brand: 'Hyundai', model: 'Solaris', year: 2020},
  {brand: 'Kia', model: 'Sportage', year: 2023},
  {brand: 'BMW', model: '3 Series', year: 2021},
  {brand: 'Lada', model: 'Vesta', year: 2023}
];
let selected = null;
const root = document.getElementById('cars');
for (const car of cars) {
  const card = document.createElement('section'); card.className = 'car';
  const title = document.createElement('strong'); title.textContent = `${car.brand} ${car.model}`;
  const year = document.createElement('small'); year.textContent = `Год: ${car.year}`;
  const button = document.createElement('button'); button.textContent = 'Выбрать';
  button.addEventListener('click', () => {
    selected = car;
    document.querySelectorAll('.car button').forEach(b => b.textContent = 'Выбрать');
    button.textContent = 'Выбрано';
    if (tg) { tg.MainButton.setText('Отправить выбор'); tg.MainButton.show(); }
  });
  card.append(title, year, button); root.append(card);
}
if (tg) tg.MainButton.onClick(() => { if (selected) tg.sendData(JSON.stringify(selected)); });
