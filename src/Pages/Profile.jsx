import { useLocation } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
import Holder from "../Components/Holder/Holder";
import Card from "../Components/Card/Card";

export default function Profile() {
  const { state } = useLocation();

  return (
    <>
      <Holder />

      <div className="profile-container">
        <div className="profile-card">
          <h2>{state?.username}</h2>

          <p><strong>Email:</strong> {state?.email}</p>
          <p><strong>Ім'я:</strong> {state?.firstName}</p>
          <p><strong>Прізвище:</strong> {state?.lastName}</p>
          <p><strong>Телефон:</strong> {state?.phone}</p>
          <p><strong>Дата народження:</strong> {state?.birthDate}</p>
          <p><strong>Країна:</strong> {state?.country}</p>
          <p><strong>Місто:</strong> {state?.city}</p>
        </div>

        <div className="profile-content">
          <h2>Welcome to your profile!</h2>
          <Card/>
        </div>
      </div>

      <Footer />
    </>
  );
}