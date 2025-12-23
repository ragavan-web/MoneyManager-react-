import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    titleInput: '',
    amountInput: '',
    typeInput: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amountInput: event.target.value})
  }

  onChangeType = event => {
    this.setState({typeInput: event.target.value})
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {titleInput, amountInput, typeInput} = this.state

    if (titleInput === '' || amountInput === '') {
      return
    }

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: typeInput,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      titleInput: '',
      amountInput: '',
      typeInput: transactionTypeOptions[0].optionId,
    }))
  }

  onDeleteTransaction = id => {
    this.setState(prevState => ({
      transactionsList: prevState.transactionsList.filter(
        each => each.id !== id,
      ),
    }))
  }

  getIncome = () => {
    const {transactionsList} = this.state
    return transactionsList
      .filter(each => each.type === 'INCOME')
      .reduce((sum, each) => sum + each.amount, 0)
  }

  getExpenses = () => {
    const {transactionsList} = this.state
    return transactionsList
      .filter(each => each.type === 'EXPENSES')
      .reduce((sum, each) => sum + each.amount, 0)
  }

  render() {
    const {titleInput, amountInput, typeInput, transactionsList} = this.state
    const income = this.getIncome()
    const expenses = this.getExpenses()
    const balance = income - expenses

    return (
      <div className="app-container">
        <div className="money-manager-container">
          <div className="header-container">
            <h1 className="heading">Hi, Mohan</h1>
            <p className="header-para">
              Welcome back to your <span className="money">Money Manager</span>
            </p>
          </div>

          <MoneyDetails balance={balance} income={income} expenses={expenses} />

          <div className="transaction-container">
            <form className="form-container" onSubmit={this.onAddTransaction}>
              <h1 className="transaction-heading">Add Transaction</h1>

              <label className="label" htmlFor="title">
                TITLE
              </label>
              <input
                id="title"
                type="text"
                className="input"
                value={titleInput}
                onChange={this.onChangeTitle}
                placeholder="TITLE"
              />

              <label className="label" htmlFor="amount">
                AMOUNT
              </label>
              <input
                id="amount"
                type="text"
                className="input"
                value={amountInput}
                onChange={this.onChangeAmount}
                placeholder="AMOUNT"
              />

              <label className="label" htmlFor="type">
                TYPE
              </label>
              <select
                id="type"
                className="select"
                value={typeInput}
                onChange={this.onChangeType}
              >
                {transactionTypeOptions.map(each => (
                  <option key={each.optionId} value={each.optionId}>
                    {each.displayText}
                  </option>
                ))}
              </select>

              <button type="submit" className="add-button">
                Add
              </button>
            </form>

            <div className="history-container">
              <h1 className="transaction-heading">History</h1>

              {/* ✅ HEADER MUST BE INSIDE UL (CCBP EXPECTATION) */}
              <ul className="history-list">
                <li className="history-header">
                  <p className="history-text">Title</p>
                  <p className="history-text">Amount</p>
                  <p className="history-text">Type</p>
                </li>

                {transactionsList.map(each => (
                  <TransactionItem
                    key={each.id}
                    transactionDetails={each}
                    deleteTransaction={this.onDeleteTransaction}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
