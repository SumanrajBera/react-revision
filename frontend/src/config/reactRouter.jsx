import { createBrowserRouter } from "react-router";
import Pagniation from "../Pagination/Pagniation";
import Home from "../Home/Home";
import Layout from "../layout/Layout";

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/pagination",
                element: <Pagniation />
            }
        ]
    }
]);

