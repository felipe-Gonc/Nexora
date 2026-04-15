import { Route, Routes } from "react-router-dom";
import { Login } from "./Pages/LoginPage";
import { Signin } from "./Pages/SigninPage";
import { Home } from "./Pages/HomePage";

import { Layout } from "./conponents/Layout";

function App() {
  return (
    <div className="w-screen  h-screen bg-[#060607] overflow-hidden p-5">
      <div className="h-full w-full">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signin" element={<Signin />} />

          <Route element={<Layout />}>
            <Route path="/home" element={<Home />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;