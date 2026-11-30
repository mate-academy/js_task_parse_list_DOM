'use strict';

const list = [...document.querySelectorAll('li')];

// console.log(list);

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

// console.log(sortList(list));
sortList(list);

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

const listStructure = document.querySelector('ul');

listStructure.replaceWith(getEmployees(list));
