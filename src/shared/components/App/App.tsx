import { Home } from "@/scenes";
import { Route, Routes } from "react-router";

import { Layout } from "../Layout";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/*" element={<Home />} />
      </Route>
    </Routes>
  );
}
