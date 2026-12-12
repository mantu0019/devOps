import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(
  helmet({
    // 1. Cross-Site Scripting (XSS)
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },

    // 2. Clickjacking Protection
    frameguard: {
      action: "deny",
    },

    // 3. MIME Sniffing Protection
    noSniff: true,

    // 4. HTTPS Enforcement
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
    },

    // 5. Hide Express Technology
    hidePoweredBy: true,

    // 6. DNS Prefetch Control
    dnsPrefetchControl: {
      allow: false,
    },

    // 7. Referrer Leakage Protection
    referrerPolicy: {
      policy: "strict-origin-when-cross-origin",
    },

    // 8. Cross-Origin Opener Policy
    crossOriginOpenerPolicy: {
      policy: "same-origin",
    },

    // 9. Cross-Origin Resource Policy
    crossOriginResourcePolicy: {
      policy: "same-origin",
    },

    // 10. Cross-Origin Embedder Policy
    crossOriginEmbedderPolicy: false,

    // 11. Legacy XSS Filter
    xssFilter: false,
  }),
);

// 12. Permissions Policy
app.use((req, res, next) => {
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );

  next();
});

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("i m good");
});

app.get("/data", (req, res) => {
  const users = [
    { name: "mantu kumar" },
    { name: "vishal kumar" },
    { name: "darwin kumar" },
    { name: "johnny json" },
    { name: "rahul kumar" },
    { name: "rohit sharma" },
    { name: "amit kumar" },
    { name: "sumit singh" },
    { name: "ankit kumar" },
    { name: "vikash kumar" },
    ...Array.from({ length: 9990 }, (_, i) => ({
      name: `user ${i + 11}`,
    })),
  ];

  console.log(users);
  console.log(users.length); // 10000

  return res.status(201).json({
    message: "good",
    users,
  });
});

export default app;
