'use strict';

// Find `<ul>` element
const listStructure = document.querySelector('ul');

// Get direct child elements and convert them into array
const list = [...listStructure.children];

// Convert salary (string) into number
function convertSalaryToNumber(salary) {
  return Number(salary.replace(/[^0-9]/g, ''));
}

// Sort list items in descending order by salary
function sortList(listOfEmployees) {
  const sortedList = listOfEmployees.sort((employee1, employee2) => {
    return (
      convertSalaryToNumber(employee2.dataset.salary) -
      convertSalaryToNumber(employee1.dataset.salary)
    );
  });

  listStructure.append(...sortedList);

  return sortedList;
}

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

sortList(list);
getEmployees(list);
