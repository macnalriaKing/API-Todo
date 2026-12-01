import "./App.css";
import FindSpace from "./Findspace/Index";
import MyReservation from "./MyReservation";
import SelectTime from "./SelectTime";

function App() {
  return (
    <div className="split menu">
      <FindSpace />
      {/* <MyReservation />
      <SelectTime /> */}
    </div>
  );
}

export default App;
