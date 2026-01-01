import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Categories from "./components/Categories";
import VideoGrid from "./components/VideoGrid";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header />
        <Categories />
        <VideoGrid />
      </div>
    </div>
  );
}

export default App;