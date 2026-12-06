import ShopHeader from "./components/Layout/ShopHeader";
import ProductSection from "./components/Products/ProductSection";
import CafeDrinksPage from "./components/Task8/CafeDrinksPage";
import ReviewSection from "./components/Reviews/ReviewSection";
import Cart from "./components/Cart.jsx";
import OrderInfo from "./components/Order/OrderInfo";
import Footer from "./components/Layout/Footer";

function App() {
  return (
    <div className="app">
      <ShopHeader />

      <main>
        <ProductSection />
        <CafeDrinksPage />
        <ReviewSection />
        <Cart />
        <OrderInfo />
      </main>

      <Footer />
    </div>
  );
}

export default App;