//import { type RouteConfig, index } from "@react-router/dev/routes";

//export default [index("routes/home.tsx")] satisfies RouteConfig;
import { type RouteConfig, index, layout } from "@react-router/dev/routes";

export default [
  layout("../layouts/MainLayout.tsx", [
    index("routes/home.tsx"),
  ]),
] satisfies RouteConfig;