import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import FormInline from "./pages/FormInline";
import FormIframe from "./pages/FormIframe";
import FormHosted from "./pages/FormHosted";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Checkout from "./pages/Checkout";
import OtherForms from "./pages/OtherForms";
import Thanks from "./pages/Thanks";
import TestGuide from "./pages/TestGuide";
import Setup from "./pages/Setup";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/form-inline" element={<FormInline />} />
        <Route path="/form-iframe" element={<FormIframe />} />
        <Route path="/form-hosted" element={<FormHosted />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/other-forms" element={<OtherForms />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route path="/test-guide" element={<TestGuide />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}
