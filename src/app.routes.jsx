import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import Miscellaneous from "./Miscellaneous";
import Pagination from "./Pagination";


const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Miscellaneous />
            },
            {
                path: "/pagination",
                element: <Pagination />
            }
        ]
    }
])

export default router