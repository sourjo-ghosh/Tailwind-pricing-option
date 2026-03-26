import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./components/DaisyNav/DaisyNav";
import Navbar from "./components/Navbar/Navbar";
import PricingOption from "./components/PricingOption";
import SuspanseCard from "./components/SuspanseCard";
function App() {
  const PricingPromise = fetch("pricingData.json").then((res) => res.json());
  return (
    <>
      <header>
        <Navbar></Navbar>
        {/* <DaisyNav></DaisyNav> */}
      </header>
      <main>
        <h2 className="text-center mt-6 text-3xl">
          Get Out Premium Member ship
        </h2>
        <Suspense fallback={<SuspanseCard></SuspanseCard>}>
          <PricingOption PricingPromise={PricingPromise}></PricingOption>
        </Suspense>
      </main>
    </>
  );
}

export default App;
