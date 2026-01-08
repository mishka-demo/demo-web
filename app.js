const products = ['Honey', 'Salmon', 'Blueberries'];
const list = document.createElement('ul');
for (const name of products) {
  const item = document.createElement('li');
  item.textContent = name;
  list.append(item);
}
document.body.append(list);
