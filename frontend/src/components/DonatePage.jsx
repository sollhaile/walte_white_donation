import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function DonatePage() {
  const navigate = useNavigate();

  useEffect(() => {
    axios.post("http://localhost:5000/api/create-payment")
      .then(response => {
        const paymentUrl = response.data.checkout_url;
        window.location.href = paymentUrl;
      })
      .catch(error => {
        console.error("Error initiating payment:", error);
        navigate("/");
      });
  }, [navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-gray-100">
      <p>Redirecting to payment...</p>
    </div>
  );
}

export default DonatePage;
