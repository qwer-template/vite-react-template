import routes from "./router/index";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { RouteConfig } from "@/types/route";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((item: RouteConfig) => {
          return (
            <Route
              key={item.path}
              path={item.path}
              element={<item.component />}
            />
          );
        })}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
