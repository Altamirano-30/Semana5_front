import "./App.css";
import EmployeeList from "./components/EmployeeList";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Administrador de Empleados</h1>
      </header>

      <main>
        <EmployeeList />
      </main>a

      <footer>
        <p>CRUD de Empleados © 2026</p>
      </footer>
    </div>
  );
}

export default App;