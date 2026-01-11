import React from "react";
import { Routes, Route } from "react-router-dom";
import "@magnetic/core/styles.css";

import TopNav from "./Components/TopNav/TopNav";
import SampleList from "./Pages/SampleList/SampleList";

const Dummy = ({ title }) => (
  <div style={{ padding: 16 }}>
    <h2 style={{ margin: 0 }}>{title}</h2>
    <p style={{ opacity: 0.8 }}>Placeholder page</p>
  </div>
);

export default function App() {
  return (
    <>
      <TopNav />
      <Routes>
        <Route path="/" element={<SampleList />} />
        <Route path="/campaigns" element={<Dummy title="Campaigns" />} />
        <Route path="/users" element={<Dummy title="Users" />} />
        <Route path="/accounts" element={<Dummy title="Accounts" />} />
        <Route path="/carrier-access" element={<Dummy title="Carrier Access Management" />} />
        <Route path="/analytics" element={<Dummy title="Analytics" />} />
      </Routes>
    </>
  );
}
