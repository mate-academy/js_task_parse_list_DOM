'use strict';

// write code here
const employees = document.querySelector('ul');

const salaryFrom = (salary) => +salary.replace('$', '').replaceAll(',', '');

function sortList(list) {
  const listArr = [...list.children];

  listArr.sort(
    (a, b) => salaryFrom(b.dataset.salary) - salaryFrom(a.dataset.salary),
  );

  return list.append(...listArr);
}

function getEmployees(list) {
  return [...list.children].map((li) => ({
    name: li.textContent.trim(),
    position: li.dataset.position,
    salary: salaryFrom(li.dataset.salary),
    age: +li.dataset.age,
  }));
}

sortList(employees);
getEmployees(employees);
