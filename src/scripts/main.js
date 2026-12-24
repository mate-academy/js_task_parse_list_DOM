'use strict';

const employeesList = document.querySelectorAll('[data-position]');
const employeesContainer = document.querySelector('ul');

const parseSalary = (salary) => {
  return +salary.split('').slice(1).join('').replaceAll(',', '');
};

const sortList = (list) => {
  return Array.from(list).sort(
    (a, b) => parseSalary(b.dataset.salary) - parseSalary(a.dataset.salary),
  );
};

const sortedEmployees = sortList(employeesList);

employeesContainer.append(...sortedEmployees);

const getEmployees = (list) => {
  return Array.from(list).map((el) => {
    return {
      name: el.innerText,
      position: el.dataset.position,
      salary: parseSalary(el.dataset.salary),
      age: el.dataset.age,
    };
  });
};

getEmployees(sortedEmployees);
