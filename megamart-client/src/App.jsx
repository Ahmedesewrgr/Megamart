import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import CategoryBar from "./components/CategoryBar";
import SmartphoneDeals from "./components/ٍSmartphoneDeals";
import TopCategories from "./components/TopCategories";
import ElectronicsBrands from "./components/ElectronicsBrands";
import DailyEssentials from "./components/DailyEssentials";
import Footer from "./components/Footer";

import "./App.css";
function App() {
  return (
    <div className="main-container">
      <Navbar />
      <CategoryBar />
      <Banner />
      <SmartphoneDeals />
      <TopCategories />
      <ElectronicsBrands />
      <DailyEssentials />
      <Footer />
    </div>
  );
}

export default App;
