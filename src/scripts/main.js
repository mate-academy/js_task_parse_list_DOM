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

const employeesList = [...document.querySelectorAll('li')];

function sortList(list) {
  return list.sort(
    (a, b) => getSalary(b.dataset.salary) - getSalary(a.dataset.salary),
  );
}

const salaryDescend = sortList(employeesList);

document.querySelector('ul').append(...salaryDescend);

function getEmployees(list) {
  const employees = [];

  for (let i = 0; i < list.length; i++) {
    const employeeName = list[i].textContent;
    const position = list[i].dataset.position;
    const salary = list[i].dataset.salary;
    const age = list[i].dataset.age;

    employees.push({
      name: employeeName,
      position,
      salary,
      age,
    });
  }

  return employees;
}

getEmployees([...document.querySelectorAll('li')]);
