import "./App.css";
import { SearchBar } from "./components/SearchBar";
import { useSearchParams } from "react-router";

function App() {
    return (
        <div className="m-5">
            <h1 className="text-xl">Crime Data Search</h1>
            <SearchBar />
        </div>
    );
}

export default App;
