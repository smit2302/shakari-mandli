 let loans = JSON.parse(localStorage.getItem('loans')) || [];

  function renderLoans() {
    let accountTable = document.getElementById('accountTable');
    accountTable.innerHTML = '';
    loans.forEach((loan, index) => {
      let si = (loan.amount * loan.rate * loan.years) / 100;
      let ci = loan.amount * (Math.pow((1 + loan.rate / 100), loan.years)) - loan.amount;

      accountTable.innerHTML += `
        <tr>
          <td>${loan.name}</td>
          <td>${loan.amount}</td>
          <td>${loan.rate}</td>
          <td>${loan.years}</td>
          <td>${si.toFixed(2)}</td>
          <td>${ci.toFixed(2)}</td>
          <td><button class="btn btn-danger btn-sm" onclick="deleteLoan(${index})">Delete</button></td>
        </tr>`;
    });
  }

  function deleteLoan(index) {
    loans.splice(index, 1);
    localStorage.setItem('loans', JSON.stringify(loans));
    renderLoans();
  }

  document.getElementById('loanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let loan = {
      name: document.getElementById('name').value,
      amount: parseFloat(document.getElementById('amount').value),
      rate: parseFloat(document.getElementById('rate').value),
      years: parseInt(document.getElementById('years').value)
    };
    loans.push(loan);
    localStorage.setItem('loans', JSON.stringify(loans));
    renderLoans();
    this.reset();
  });

  renderLoans();


