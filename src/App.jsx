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
import HardToCapture from "./pages/HardToCapture";
import MultiStep from "./pages/MultiStep";
import Validation from "./pages/Validation";
import FieldTypes from "./pages/FieldTypes";
import StandardNames from "./pages/StandardNames";
import SameIdPage from "./pages/SameIdPage";
import DataTests from "./pages/DataTests";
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
        <Route path="/hard-to-capture" element={<HardToCapture />} />
        <Route path="/multi-step" element={<MultiStep />} />
        <Route path="/validation" element={<Validation />} />
        <Route path="/field-types" element={<FieldTypes />} />
        <Route path="/standard-names" element={<StandardNames />} />
        <Route path="/landing-a" element={<SameIdPage key="a" variant="a" />} />
        <Route path="/landing-b" element={<SameIdPage key="b" variant="b" />} />
        <Route path="/data-tests" element={<DataTests />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route path="/test-guide" element={<TestGuide />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}
