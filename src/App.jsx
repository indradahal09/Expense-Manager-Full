import AddExpense from "./components/AddExpense";
import AddIncome from "./components/AddIncome";
import Home from "./components/Home";
import NavBar from "./components/NavBar";

export default function App() {
  return (
    <div>
      <AddIncome />
      <AddExpense />
      <div className="flex">
        <NavBar />
        <div className="py-10">
          <Home />
        </div>
      </div>
    </div>
  )
}