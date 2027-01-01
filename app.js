import { splitBill } from './split.js';

const $ = (id) => document.getElementById(id);
const MAX_BILL = 1_000_000;
const MAX_TIP = 1000;
const MAX_PEOPLE = 100;

// An empty field counts as 0.
const read = (id) => Number($(id).value) || 0;

// What is wrong with the bill or tip, if anything.
function amountProblem(bill, tip) {
  if (bill < 0 || tip < 0) return "Bill and tip can't be negative";
  if (bill > MAX_BILL) return 'Enter a bill of 1,000,000 or less';
  if (tip > MAX_TIP) return 'Enter a tip of 1000% or less';
  return '';
}

function peopleProblem(people) {
  if (people < 1) return 'Add at least one person to split the bill';
  if (!Number.isInteger(people)) return 'Use a whole number of people';
  if (people > MAX_PEOPLE) return `Enter ${MAX_PEOPLE} people or fewer`;
  return '';
}

function update() {
  const bill = read('bill');
  const tip = read('tip');
  const people = read('people');
  const badAmount = amountProblem(bill, tip);
  const problem = badAmount || peopleProblem(people);

  // One "person" gives the whole total.
  $('total').textContent = badAmount ? '–' : splitBill(bill, tip, 1)[0].toFixed(2);

  $('message').hidden = !problem;
  $('message').textContent = problem;

  $('shares').replaceChildren(
    ...(problem ? [] : splitBill(bill, tip, people)).map((share, i) => {
      const row = document.createElement('li');
      const name = document.createElement('span');
      const amount = document.createElement('strong');
      name.textContent = `Person ${i + 1}`;
      amount.textContent = share.toFixed(2);
      row.append(name, amount);
      return row;
    }),
  );
}

$('form').addEventListener('input', update);
$('form').addEventListener('submit', (event) => event.preventDefault());
update();
