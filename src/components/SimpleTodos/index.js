import { Component } from "react";
import { v4 as uuidv4 } from "uuid";
import SimpleTodoItem from "../SimpleTodoItem";
import "./index.css";

const initialTodosList = [
  { id: 1, title: "Book the ticket for today evening", completed: false },
  { id: 2, title: "Rent the movie for tomorrow movie night", completed: false },
  {
    id: 3,
    title: "Confirm the slot for the yoga session tomorrow morning",
    completed: false,
  },
  { id: 4, title: "Drop the parcel at Bloomingdale", completed: false },
  { id: 5, title: "Order fruits on Big Basket", completed: false },
  { id: 6, title: "Fix the production issue", completed: false },
  { id: 7, title: "Confirm my slot for Saturday Night", completed: false },
  { id: 8, title: "Get essentials for Sunday car wash", completed: false },
];

class SimpleTodos extends Component {
  state = {
    activeTodosList: initialTodosList,
    inputValue: "",
  };

  handleAddTodo = () => {
    const { inputValue } = this.state;
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    const inputParts = trimmedValue.split(" ");
    const lastWord = inputParts[inputParts.length - 1];
    const repeatCount = parseInt(lastWord);

    let newEntries = [];

    if (!Number.isNaN(repeatCount) && repeatCount > 0) {
      const todoTitle = inputParts.slice(0, -1).join(" ") || trimmedValue;
      newEntries = Array.from({ length: repeatCount }, () => ({
        id: uuidv4(),
        title: todoTitle,
        completed: false,
      }));
    } else {
      newEntries = [{ id: uuidv4(), title: trimmedValue, completed: false }];
    }

    this.setState((prevState) => ({
      activeTodosList: [...prevState.activeTodosList, ...newEntries],
      inputValue: "",
    }));
  };

  onDelete = (id) => {
    const { activeTodosList } = this.state;
    this.setState({
      activeTodosList: activeTodosList.filter((todo) => todo.id !== id),
    });
  };

  onToggleStatus = (id) => {
    this.setState((prevState) => ({
      activeTodosList: prevState.activeTodosList.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  };

  updateTodoTitle = (id, newTitle) => {
    this.setState((prevState) => ({
      activeTodosList: prevState.activeTodosList.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      ),
    }));
  };

  render() {
    const { activeTodosList, inputValue } = this.state;

    return (
      <div className="app-container">
        <div className="todos-card">
          <h1 className="heading">Simple Todos</h1>
          <div className="input-container">
            <input
              type="text"
              className="user-input"
              value={inputValue}
              onChange={(e) => this.setState({ inputValue: e.target.value })}
            />
            <button
              type="button"
              className="add-btn"
              onClick={this.handleAddTodo}
            >
              Add
            </button>
          </div>
          <ul className="todos-list">
            {activeTodosList.map((todo) => (
              <SimpleTodoItem
                key={todo.id}
                todoItemDetails={todo}
                onDeleteTodo={this.onDelete}
                onToggleTodo={this.onToggleStatus}
                onUpdateTitle={this.updateTodoTitle}
              />
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default SimpleTodos;
