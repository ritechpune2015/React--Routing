import { Routes, Route } from "react-router-dom";
import { HomeComponent } from "./components/home";
import { AboutComponent } from "./components/about";
import { ContactComponent } from "./components/contact";
import { ProductDetailsComponent } from "./components/ProductDetails";
export function RouteConfig() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeComponent />} />
        <Route path="/about" element={<AboutComponent />} />
        <Route path="/contact" element={<ContactComponent />} />
        <Route
          path="/productdet/:pname/:mname/:price"
          element={<ProductDetailsComponent />}
        />

        <Route path="*" element={<h2> Page Not Found </h2>} />
      </Routes>
    </>
  );
}
