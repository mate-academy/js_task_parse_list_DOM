'use strict';

function helper(item) {
  return item.replaceAll(/[$,]/g, '');
}

function sortList(list) {
  const li = [...list.querySelectorAll('li')];

  const sorted = li.sort(
    (el1, el2) =>
      Number(helper(el2.dataset.salary)) - Number(helper(el1.dataset.salary)),
  );

  list.append(...sorted);
}

sortList(document.querySelector('ul'));

function getEmployees(list) {
  const li = [...list.querySelectorAll('li')];
  const arr = [];

  li.forEach((el) => {
    const employees = {};

    employees.name = el.textContent;
    employees.position = el.dataset.position;
    employees.salary = Number(el.dataset.salary.replace(/[,$ ]/g, ''));
    employees.age = Number(el.dataset.age);

    arr.push(employees);
  });

  return arr;
}

getEmployees(document.querySelector('ul'));
