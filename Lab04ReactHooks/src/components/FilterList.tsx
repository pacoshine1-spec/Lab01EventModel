import { useReducer, useState } from "react";

type Item = {
  id: string;
  text: string;
  done: boolean;
};

type State = {
  items: Item[];
  filter: "all" | "open" | "done";
};

type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: string }
  | { type: "setFilter"; filter: State["filter"] };

const initialState: State = {
  items: [
    { id: "1", text: "Learn useReducer", done: false },
    { id: "2", text: "Practice React Hooks", done: true },
  ],
  filter: "all",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: Date.now().toString(),
            text: action.text,
            done: false,
          },
        ],
      };

    case "toggle":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, done: !item.done }
            : item,
        ),
      };

    case "setFilter":
      return {
        ...state,
        filter: action.filter,
      };

    default:
      return state;
  }
}

export function FilterList() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  const filteredItems = state.items.filter((item) => {
    if (state.filter === "open") return !item.done;
    if (state.filter === "done") return item.done;
    return true;
  });

  function handleAdd() {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    dispatch({
      type: "add",
      text: trimmedText,
    });

    setText("");
  }

  return (
    <section>
      <h2>Filter List</h2>

      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Enter an item"
      />

      <button onClick={handleAdd}>Add</button>

      <div>
        <button onClick={() => dispatch({ type: "setFilter", filter: "all" })}>
          All
        </button>

        <button onClick={() => dispatch({ type: "setFilter", filter: "open" })}>
          Open
        </button>

        <button onClick={() => dispatch({ type: "setFilter", filter: "done" })}>
          Done
        </button>
      </div>

      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>
            <button onClick={() => dispatch({ type: "toggle", id: item.id })}>
              {item.done ? "Undo" : "Done"}
            </button>{" "}
            {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}