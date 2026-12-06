'use strict';

// write code here
function getSalary(salary) {
  const cleaned = salary.slice(1).trim().replaceAll(',', '');

  if (!cleaned) {
    return null;
  }

  const value = Number(cleaned);

  return Number.isFinite(value) && value >= 0 ? value : null;
}

function sortList(list) {
  const employees = [...list.querySelectorAll('li')];

  employees.sort(
    (a, b) => getSalary(b.dataset.salary) - getSalary(a.dataset.salary),
  );

  list.append(...employees);
}

function getEmployees(list) {
  const employees = [];
  const listItems = list.querySelectorAll('li');

  for (let i = 0; i < listItems.length; i++) {
    const employeeName = listItems[i].textContent;
    const position = listItems[i].dataset.position;
    const salary = listItems[i].dataset.salary;
    const age = listItems[i].dataset.age;

    employees.push({
      name: employeeName,
      position,
      salary,
      age,
    });
  }

  return employees;
}

const employeeList = document.querySelector('ul');

sortList(employeeList);
getEmployees(employeeList);
