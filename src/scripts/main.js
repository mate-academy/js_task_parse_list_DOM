'use strict';

function sortList() {
  const list = [...document.querySelectorAll('li')];

  const sorted = list.sort(
    (el1, el2) =>
      Number(el1.dataset.salary.replaceAll(/[$,]/g, '')) -
      Number(el2.dataset.salary.replaceAll(/[$,]/g, '')),
  );

  document.querySelector('ul').append(...sorted);
}

sortList();

function getEmployees() {
  const list = [...document.querySelectorAll('li')];
  const arr = [];

  list.forEach((el) => {
    const employees = {};

    employees.name = el.textContent;
    employees.position = el.dataset.position;
    employees.salary = el.dataset.salary;
    employees.age = Number(el.dataset.age);

    arr.push(employees);
  });

  return arr;
}

getEmployees();
