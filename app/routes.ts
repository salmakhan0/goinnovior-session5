import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./layout/Mainlayout.tsx", [
    index("./routes/home.tsx"),
    route("service-details", "./routes/serviceDetails.tsx"),
    route("checkout", "./routes/checkout.tsx"),
    route("new-service", "./routes/NewService.tsx"),
   
  ]),
  route("cart-details", "./routes/CartDetails.tsx"),
  route("order-review", "./routes/ManageAllOrder.tsx"),

  route("appointment", "./routes/appointment.tsx"),
   route("signup", "./routes/signup.tsx"),
   route("login", "./routes/login.tsx"),
] satisfies RouteConfig;