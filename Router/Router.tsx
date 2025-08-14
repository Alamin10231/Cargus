
import {
  createBrowserRouter,
  
} from "react-router";
import {Home} from "../src/components/Pages/Home"
 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
  },
]);