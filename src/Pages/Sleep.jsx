import Footer from "../Components/Footer/Footer";
import Holder from "../Components/Holder/Holder";
import Product from "../Components/Product/Product"
export default function Sleap() {
  return (
    <div>
      <Holder/>
      <Product catalog="lingerie" />
      <Footer/>
    </div>
  );
}