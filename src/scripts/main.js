'use strict';

const listElement = document.querySelector('ul');

function parseSalary(salary) {
  const cleanSalary = salary.replaceAll('$', '').replaceAll(',', '');

  return Number(cleanSalary);
}

function sortList(list) {
  const items = [...list.querySelectorAll('li')];

  items.sort((a, b) => {
    return parseSalary(b.dataset.salary) - parseSalary(a.dataset.salary);
  });
  list.append(...items);
}

function getEmployees(list) {
  const items = [...list.querySelectorAll('li')];

  return items.map((item) => ({
    name: item.textContent.trim(),
    position: item.dataset.position,
    salary: parseSalary(item.dataset.salary),
    age: Number(item.dataset.age),
  }));
}

sortList(listElement);
getEmployees(listElement);
