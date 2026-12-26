'use strict';

const employeeList = document.querySelector('ul');

function getSalary(salary) {
  return Number(salary.replace(/[$,]/g, ''));
}

function sortList(list) {
  const employees = Array.from(list.children);

  employees.sort((a, b) => {
    return getSalary(b.dataset.salary) - getSalary(a.dataset.salary);
  });

  list.append(...employees);
}

function getEmployees(list) {
  const employees = Array.from(list.children);

  return employees.map((employee) => ({
    name: employee.textContent.trim(),
    position: employee.dataset.position,
    salary: employee.dataset.salary,
    age: employee.dataset.age,
  }));
}

sortList(employeeList);
getEmployees(employeeList);
