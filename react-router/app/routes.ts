import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),  // 2.配置路由
    route("/about","routes/about.tsx"),
    route("/more","routes/more.tsx"),
    route("/useCallback","routes/useCallback.tsx"),
    route("/useContext","routes/useContext.tsx"),
    route("/useEffect","routes/useEffect.tsx"),
] satisfies RouteConfig;
