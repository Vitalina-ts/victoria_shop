import Footer from "../Components/Footer/Footer";
import Holder from "../Components/Holder/Holder";
import Product from "../Components/Product/Product"
export default function Lotion() {
  return (
    <div>
      <Holder/>
      <Product catalog="lotion" />
      <Footer/>
    </div>
  );
}