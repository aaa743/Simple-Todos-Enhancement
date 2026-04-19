import { Component } from "react";
import "./index.css";

class SimpleTodoItem extends Component {
  state = {
    isEditing: false,
  };

  onClickEditSave = () => {
    const { isEditing } = this.state;
    const { todoItemDetails, onUpdateTitle } = this.props;
    const { id } = todoItemDetails;

    if (isEditing) {
      this.setState({ isEditing: false });
    } else {
      this.setState({ isEditing: true });
    }
  };

  render() {
    const { isEditing } = this.state;
    const {
      todoItemDetails,
      onDeleteTodo,
      onToggleTodo,
      onUpdateTitle,
    } = this.props;
    const { id, title, completed } = todoItemDetails;

    const textStyle = completed ? "title strike-through" : "title";

    return (
      <li className="todo-item">
        <div className="content-container">
          <input
            type="checkbox"
            className="checkbox"
            checked={completed}
            onChange={() => onToggleTodo(id)}
          />
          {isEditing ? (
            <input
              type="text"
              className="edit-input"
              value={title}
              onChange={(event) => onUpdateTitle(id, event.target.value)}
            />
          ) : (
            <p className={textStyle}>{title}</p>
          )}
        </div>
        <div className="buttons-container">
          <button
            type="button"
            className="edit-btn"
            onClick={this.onClickEditSave}
          >
            {isEditing ? "Save" : "Edit"}
          </button>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDeleteTodo(id)}
          >
            Delete
          </button>
        </div>
      </li>
    );
  }
}

export default SimpleTodoItem;
