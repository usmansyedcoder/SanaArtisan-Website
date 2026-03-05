import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StaffDetails from "./pages/StaffDetails";
import ScrollToTop from "./components/ScrollToTop"; // Import the component

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Add this line */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/staff/:id" element={<StaffDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
