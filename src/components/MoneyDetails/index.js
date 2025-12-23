// Write your code here
import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props

  return (
    <div className="money-details-container">
      <div className="details-card balance">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
          alt="balance"
          className="details-img"
        />
        <div>
          <p>Your Balance</p>
          <p data-testid="balanceAmount">₹ {balance}</p>
        </div>
      </div>

      <div className="details-card income">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
          alt="income"
          className="details-img"
        />
        <div>
          <p>Your Income</p>
          <p data-testid="incomeAmount">₹ {income}</p>
        </div>
      </div>

      <div className="details-card expenses">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
          alt="expenses"
          className="details-img"
        />
        <div>
          <p>Your Expenses</p>
          <p data-testid="expensesAmount">₹ {expenses}</p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails
