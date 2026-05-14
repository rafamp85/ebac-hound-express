// App file contains the Header, Main and Footer components as in index.html

import Header from "./header/components/Header";
import Home from "./home/components/Home";
import Footer from "./footer/components/Footer";
import { Route, Routes } from "react-router-dom";
import RegistrationGuides from "./registration-guides/components/RegistrationGuides";
import SearchGuides from "./search-guides/components/SearchGuides";
import ListsGuides from "./lists-guides/components/ListsGuides";
import HistoricGuides from "./historic-guides/components/HistoricGuides";
import GeneralState from "./general-state/components/GeneralState";


function App() {
  return (
    <div className="hound-express">
      {/* <Header />
      <Home />
      <Footer /> */}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration-guides" element={<RegistrationGuides />} />
        <Route path="/search-guides" element={<SearchGuides />} />
        <Route path="/lists-guides" element={<ListsGuides />} />
        <Route path="/historic-guides" element={<HistoricGuides />} />
        <Route path="/general-state" element={<GeneralState />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App