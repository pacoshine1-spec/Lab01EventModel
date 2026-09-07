import { Panel } from "./components/Panel";
import { Badge } from "./components/Badge";

function App() {
  return (
    <main>
      <h1>Laboratory Activity 3</h1>

      <Panel title="React + TypeScript">
        <p>This is a typed functional component.</p>

        <Badge tone="success">
          Components are working!
        </Badge>
      </Panel>

      <Panel title="Event Driven Programming">
        <p>React uses declarative UI composition.</p>

        <Badge tone="warning">
          Ready for event wiring
        </Badge>
      </Panel>
    </main>
  );
}

export default App;