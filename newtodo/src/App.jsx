import styles from "./App.module.css";
import Card from "./components/Card/Index";
import Main from "./components/Main/Index";
import Popup from "./components/Popup/Index";
import Sidebar from "./components/Sidebar/Index";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const queryClient = new QueryClient();

function App() {
  return (
    <div className={styles.spilt}>
      <QueryClientProvider client={queryClient}>
        <Sidebar />
        <Main />
      </QueryClientProvider>
    </div>
  );
}

export default App;
