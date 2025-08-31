function handleFormSubmit(event) {
    event.preventDefault()
    // console.log("testtttiii")
    let amt = event.target.expenseAmt.value
    let desc = event.target.expenseDesc.value
    let cat = event.target.expenseCat.value
    if (!amt || !desc) {
        return
    }
    const id = Date.now()
    let obj = { id, amt, desc, cat }
    localStorage.setItem(id, JSON.stringify(obj))
    // localStorage('amt', amt)
    // localStorage('desc', desc)
    // localStorage('cat', cat)

    let ul = document.querySelector('ul')
    let li = document.createElement('li')
    li.setAttribute('id', id)
    li.className = 'list-group-item d-flex justify-content-between align-items-center flex-wrap';

    let delBtn = document.createElement('button')
    delBtn.setAttribute('id', 'del')
    delBtn.textContent = 'Delete Expense'

    let editBtn = document.createElement('button')
    editBtn.setAttribute('id', 'edit')
    editBtn.textContent = 'Edit Expense'

    li.textContent = `${amt} - ${desc} - ${cat}`
    li.appendChild(delBtn)
    li.appendChild(editBtn)
    ul.appendChild(li)

    delBtn.onclick = () => {
        localStorage.removeItem(obj.id)
        ul.removeChild(li)
    }

    editBtn.onclick = () => {
        document.getElementById('expenseAmt').value = obj.amt
        document.getElementById('expenseDesc').value = obj.desc
        document.getElementById('expenseCat').value = obj.cat

        localStorage.removeItem(obj.id)
        ul.removeChild(li)
    }
}