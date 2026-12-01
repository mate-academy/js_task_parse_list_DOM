'use strict';

// Get a list of employees from the document
const list = [...document.querySelectorAll('li')];

// Convert salary (string) into number
function convertSalaryToNumber(salary) {
  let cleanedSalary = '';

  for (const char of salary) {
    if (char.match(/[0-9]/)) {
      cleanedSalary += char;
    }
  }

  return Number(cleanedSalary);
}

// Update list of employees with sorted employes
function appendEmployee(sortedEmployees) {
  const listStructure = document.querySelector('ul');

  for (const employee of sortedEmployees) {
    listStructure.appendChild(employee);
  }
}

// Sort list items in descending order by salary
function sortList(listOfEmployees) {
  const sortedList = listOfEmployees.sort((employee1, employee2) => {
    return (
      convertSalaryToNumber(employee2.dataset.salary) -
      convertSalaryToNumber(employee1.dataset.salary)
    );
  });

  return appendEmployee(sortedList);
}

sortList(list);

// Get list of objects (employees) with properties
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
