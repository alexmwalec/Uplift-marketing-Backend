import express from "express";
import cors from "cors";

import homeRoutes from "./routes/home.routes.js";
import aboutRoutes from "./routes/about.routes.js";
import servicesRoutes from "./routes/services.routes.js";
import testimonialsRoutes from "./routes/testimonials.routes.js";
import contactRoutes from "./routes/contact.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/home", homeRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/contact", contactRoutes);

export default app;
