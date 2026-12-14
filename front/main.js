    const incomedy = document.getElementById('income');
    const expensedy = document.getElementById('expenses');
    const balancedy = document.getElementById('balance');
    const amountinput = document.getElementById('amount');
    const categoryinput = document.getElementById('category');
    const dateinput = document.getElementById('date');
    const typeselect = document.getElementById('type');
    const txform = document.getElementById('tx-form');
    const listexpenses = document.getElementById('list');
    const sortselect = document.getElementById('sort');
    let transactions = [];
    function renderTransactions() {
        const sorted = [...transactions];

if (sortselect.value === 'amount') {
    sorted.sort((a, b) => a.amount - b.amount);
} else if (sortselect.value === 'category') {
    sorted.sort((a, b) => a.category.localeCompare(b.category));
} else {
    sorted.sort((a, b) => a.date.localeCompare(b.date));
}
            const liste=sorted.map((tx) => {
                return `<li class="${tx.type}">${tx.category}: $${tx.amount} on ${tx.date}
        <button class="delete" data-id="${tx.id}">✕</button></li>`;
            }).join('');
            listexpenses.innerHTML = liste;
        }
    function rendertotals() {
        const income = transactions.filter((tx) => tx.type === 'income').reduce((acc, tx) => acc + tx.amount, 0);
        const expenses = transactions.filter((tx) => tx.type === 'expense').reduce((acc, tx) => acc + tx.amount, 0);
        const balance = income - expenses;
        incomedy.textContent = `$${income.toFixed(2)}`;
        expensedy.textContent = `$${expenses.toFixed(2)}`;
        balancedy.textContent = `$${balance.toFixed(2)}`;
    }
    txform.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount =Number(amountinput.value);
        if (isNaN(amount) || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        };
        const transaction = {
            id: Date.now(),
            amount: Number(amountinput.value),
            category: categoryinput.value,
            date: dateinput.value,
            type: typeselect.value,
        };
        socket.send(JSON.stringify({ type: 'add', data: transaction }));;});
        listexpenses.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete')) {
                const id = Number(e.target.dataset.id);
                socket.send(JSON.stringify({ type: 'delete', data: id }));}});
sortselect.addEventListener('change', renderTransactions);
const socket = new WebSocket('ws://localhost:3000');
socket.addEventListener('open', () => {
  console.log('Connected to the server');
});
socket.addEventListener('message', (e) => {
   const message= JSON.parse(e.data);
    if (message.type === 'list') {
         transactions = message.data;
         rendertotals();
            renderTransactions();
        }});
