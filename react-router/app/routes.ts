import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),  // 2.配置路由
    route("/about","routes/about.tsx"),
    route("/more","routes/more.tsx")
] satisfies RouteConfig;
