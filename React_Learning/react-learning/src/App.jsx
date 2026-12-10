import "./App.css";

import Header from "./components/Header";
import Student from "./components/student";
import Product from "./components/product";
import Employee from "./components/Employee";
import Counter from "./components/Counter";
import ShowPassword from "./components/ShowPassword";
import UseRefPractice from "./components/UseRefPractice";
import AutoFocus from "./components/AutoFocusInputField";
import Timer from "./components/Timer";
import Users from "./components/users";

function App() {
  return (
    <>
    <div className="main">
      <h1>My React Learning</h1>
      <div className="flexbox-grid">
        
        <div className="grid-items">
          <Header title="My Portfolio" />
          <Header title="About Me" />
        </div>

        <div className="grid-items cards">
          <Student schoolName="Goverdhan School" name="Brijesh" category="Student" age={13} />
          <Student schoolName="New Bal Vaishali School" name="Rahul" category="Student" age={14} />
        </div>

        <div className="grid-items cards">
          <Product name="Iphone 14" price={120000} category="Mobile" />
          <Product name="Samsung Galaxy S23" price={80000} category="Mobile" />
        </div>

        <div className="grid-items cards">
          <Employee name="Brijesh" position="Frontend Developer" salary={30000} />
          <Employee name="Rahul" position="Web Developer" />
        </div>

        <div className="grid-items">
          <Counter/>
        </div>

        <div className="grid-items">
          <ShowPassword/>
        </div>

        <div className="grid-items">
          <UseRefPractice/>          
        </div>

        <div className="grid-items autofocus" >
          <AutoFocus/>
        </div>

        <div className="grid-items">
          <Timer/>
        </div>

        <div className="grid-items">
          <Users/>
        </div>

      </div>
      </div>
    </>
  );
}

export default App;
