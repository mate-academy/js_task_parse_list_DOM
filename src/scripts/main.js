'use strict';

const list = [...document.querySelectorAll('li')];

function convertSalaryToNumber(salary) {
  let cleanedSalary = '';

  for (const char of salary) {
    if (char.match(/[0-9]/)) {
      cleanedSalary += char;
    }
  }

  return Number(cleanedSalary);
}

function sortList(listOfEmployees) {
  return listOfEmployees.sort((employee1, employee2) => {
    return (
      convertSalaryToNumber(employee2.dataset.salary) -
      convertSalaryToNumber(employee1.dataset.salary)
    );
  });
}

sortList(list);

function appendEmployee(sortedEmployees) {
  const listStructure = document.querySelector('ul');

  for (const employee of sortedEmployees) {
    listStructure.appendChild(employee);
  }
}

appendEmployee(list);

function getEmployees(listOfEmployees) {
  return listOfEmployees.map((employee) => {
    return {
      name: employee.innerText,
      position: employee.dataset.position,
      salary: employee.dataset.salary,
      age: employee.dataset.age,
    };
  });
}

getEmployees(list);
