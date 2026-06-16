import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./styles.css";

import "./main";

//import App from "./App";


/*const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
); */ 

createRoot(document.getElementById('root')).render(<Quiz />);