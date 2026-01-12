import { useEffect, useState } from "react";
import Panel from "../../ui/Panel.jsx";

function createStore(reducer, initialState, middleware) {
  let state = initialState;
  const listeners = new Set();

  let dispatch = action => {
    state = reducer(state, action);
    listeners.forEach(listener => listener());
  };

  if (middleware) {
    dispatch = middleware({ getState: () => state, dispatch })(dispatch);
  }

  return {
    dispatch,
    getState: () => state,
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}

const logger = store => next => action => {
  console.log("action", action);
  const result = next(action);
  console.log("state", store.getState());
  return result;
};

function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return { count: state.count + 1 };
    case "dec":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

export default function DataLayerDemo() {
  const [store] = useState(() =>
    createStore(reducer, { count: 0 }, logger)
  );
  const [count, setCount] = useState(store.getState().count);

  useEffect(() => store.subscribe(() => setCount(store.getState().count)), [store]);

  return (
    <Panel
      title="20. Data Layer Store"
      requirements={[
        "Reducer + dispatch + subscribe",
        "Middleware wrapping dispatch",
        "Immutable updates"
      ]}
      onReset={() => store.dispatch({ type: "reset" })}
    >
      <div className="demo-row">
        <button onClick={() => store.dispatch({ type: "dec" })}>-</button>
        <span>Count: {count}</span>
        <button onClick={() => store.dispatch({ type: "inc" })}>+</button>
      </div>
      <small>Logger middleware prints to console.</small>
    </Panel>
  );
}
