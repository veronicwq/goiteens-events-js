import PageBoard from "./components/PageBoard/PageBoard";
import events from "./data/upcoming-events.json";

function App() {
  return <PageBoard events={events} />;
}

export default App;
