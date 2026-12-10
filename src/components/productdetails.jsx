import { useParams, useNavigate } from "react-router-dom";
export function ProductDetailsComponent() {
  const { pname, mname, price } = useParams();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };
  return (
    <>
      <h2> Product Details </h2>
      <p>
        Product Name:{pname} <br /> Mfg Name:{mname} <br /> Price:{price} <br />
      </p>

      <input type="button" value="Go to Home" onClick={handleClick} />
    </>
  );
}
