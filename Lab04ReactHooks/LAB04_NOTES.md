# Laboratory Activity 4 Notes

## useState
useState is used in CounterPanel to manage the counter value. It allows the component to update and re-render when the count changes.

## useReducer
useReducer is used in FilterList to manage item state through actions such as add, toggle, and setFilter.

## useEffect
useEffect is used in ClockLabel to create a timer that updates every second. The interval is cleared during cleanup to prevent it from continuing after the component is removed.

## Hooks Summary
- useState manages local component state.
- useReducer manages state transitions through dispatched actions.
- useEffect synchronizes the component with the timer and performs cleanup.