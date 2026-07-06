import Footer from "../Components/Footer/Footer";
import Holder from "../Components/Holder/Holder";
import Card from "../Components/Card/Card";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <>
      <Holder />

      <div className="profile-container">
        <div className="profile-card">
          <h2>{user?.username}</h2>

          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Ім'я:</strong> {user?.firstName}</p>
          <p><strong>Прізвище:</strong> {user?.lastName}</p>
          <p><strong>Телефон:</strong> {user?.phone}</p>
          <p><strong>Дата народження:</strong> {user?.birthDate}</p>
          <p><strong>Країна:</strong> {user?.country}</p>
          <p><strong>Місто:</strong> {user?.city}</p>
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