import { Panel } from "./components/Panel";
import { Badge } from "./components/Badge";
import { CounterPanel } from "./components/CounterPanel";
import { FilterList } from "./components/FilterList";
import { ClockLabel } from "./components/ClockLabel";

function App() {
  return (
    <main>
      <h1>Laboratory Activity 4</h1>

      <Panel title="useState">
        <CounterPanel />
      </Panel>

      <Panel title="useReducer">
        <FilterList />
      </Panel>

      <Panel title="useEffect">
        <ClockLabel />
      </Panel>

      <Panel title="Lab Status">
        <Badge tone="success">
          All React Hooks are working!
        </Badge>
      </Panel>
    </main>
  );
}

export default App;