import Holder from "../Components/Holder/Holder";
import Hit from "../Components/Hit/Hit";
import Reviews from "../Components/Reviews/Reviews";
import Footer from "../Components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <Holder />

      <img
        className="home-logo"
        src="/images/victoria-hall-logo.jpg"
        alt="Victoria Hall Logo"
      />
      <Hit />

      <Reviews />

      <Footer/>

    </div>
  );
}