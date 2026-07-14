// // // let thresholds = {
// // //   LOW: 0.4,
// // //   MEDIUM: 0.7
// // // };
// // // const express = require("express");
// // // const mongoose = require("mongoose");
// // // const http = require("http");
// // // const { Server } = require("socket.io");
// // // const cors = require("cors");

// // // const CrowdStat = require("./models/CrowdStat");

// // // const app = express();
// // // const server = http.createServer(app);
// // // const io = new Server(server, { cors: { origin: "*" } });

// // // mongoose.connect("mongodb://127.0.0.1:27017/crowd");

// // // app.use(cors());
// // // app.use(express.json());

// // // app.post("/api/thresholds", (req, res) => {
// // //   thresholds = req.body;
// // //   res.json(thresholds);
// // // });

// // // app.get("/api/thresholds", (req, res) => {
// // //   res.json(thresholds);
// // // });


// // // app.post("/api/live-stats", async (req, res) => {
// // //   const stat = await CrowdStat.create({
// // //     ...req.body,
// // //     timestamp: new Date()
// // //   });

// // //   io.emit("live", stat);

// // //   if (req.body.density === "HIGH") {
// // //     io.emit("alert", "🚨 Crowd limit exceeded!");
// // //   }

// // //   res.sendStatus(200);
// // // });

// // // app.get("/api/daily", async (req, res) => {
// // //   const data = await CrowdStat.find();
// // //   res.json(data);
// // // });

// // // server.listen(5000, () =>
// // //   console.log("Backend running on http://localhost:5000")
// // // );


// // // app.get("/api/daily-summary", async (req, res) => {
// // //   const stats = await CrowdStat.find();

// // //   const summary = {};

// // //   stats.forEach(s => {
// // //     const date = s.timestamp.toISOString().split("T")[0];

// // //     if (!summary[date]) {
// // //       summary[date] = {
// // //         date,
// // //         maxPeople: s.people,
// // //         alerts: s.density === "HIGH" ? 1 : 0
// // //       };
// // //     } else {
// // //       summary[date].maxPeople = Math.max(
// // //         summary[date].maxPeople,
// // //         s.people
// // //       );
// // //       if (s.density === "HIGH") summary[date].alerts++;
// // //     }
// // //   });

// // //   res.json(Object.values(summary));
// // // });























// // let thresholds = {
// //   low: 0.4,
// //   medium: 0.7
// // };

// // const express = require("express");
// // const mongoose = require("mongoose");
// // const http = require("http");
// // const { Server } = require("socket.io");
// // const cors = require("cors");

// // const CrowdStat = require("./models/CrowdStat");

// // const app = express();
// // const server = http.createServer(app);
// // const io = new Server(server, { cors: { origin: "*" } });

// // mongoose.connect("mongodb://127.0.0.1:27017/crowd");

// // app.use(cors());
// // app.use(express.json());

// // /* ---------------- THRESHOLD API ---------------- */
// // app.get("/api/settings", (req, res) => {
// //   res.json(thresholds);
// // });

// // app.post("/api/settings", (req, res) => {
// //   const { low, medium } = req.body;
// //   thresholds.low = Number(low);
// //   thresholds.medium = Number(medium);
// //   res.json(thresholds);
// // });

// // /* ---------------- LIVE STATS ---------------- */
// // app.post("/api/live-stats", async (req, res) => {
// //   const stat = await CrowdStat.create({
// //     ...req.body,
// //     timestamp: new Date()
// //   });

// //   io.emit("live", stat);

// //   if (req.body.density === "HIGH") {
// //     io.emit("alert", "🚨 Crowd limit exceeded!");
// //   }

// //   res.sendStatus(200);
// // });

// // /* ---------------- HISTORY ---------------- */
// // app.get("/api/daily", async (req, res) => {
// //   const data = await CrowdStat.find();
// //   res.json(data);
// // });

// // /* ---------------- SUMMARY ---------------- */
// // app.get("/api/daily-summary", async (req, res) => {
// //   const stats = await CrowdStat.find();
// //   const summary = {};

// //   stats.forEach(s => {
// //     const date = s.timestamp.toISOString().split("T")[0];

// //     if (!summary[date]) {
// //       summary[date] = {
// //         date,
// //         maxPeople: s.people,
// //         alerts: s.density === "HIGH" ? 1 : 0
// //       };
// //     } else {
// //       summary[date].maxPeople = Math.max(summary[date].maxPeople, s.people);
// //       if (s.density === "HIGH") summary[date].alerts++;
// //     }
// //   });

// //   res.json(Object.values(summary));
// // });

// // /* ---------------- SERVER ---------------- */
// // const PORT = 5000;
// // server.listen(PORT, () =>
// //   console.log(`Backend running on http://localhost:${PORT}`)
// // );


// const express = require("express");
// const mongoose = require("mongoose");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");

// const CrowdStat = require("./models/CrowdStat");

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });

// app.use(cors());
// app.use(express.json({ limit: "2mb" }));

// // ─── MongoDB ─────────────────────────────────────────────────────────────────
// mongoose
//   .connect("mongodb://127.0.0.1:27017/crowd")
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// // ─── Threshold persistence ────────────────────────────────────────────────────
// let thresholds = { LOW: 0.4, MEDIUM: 0.7 };

// const ThresholdSchema = new mongoose.Schema({
//   key:   { type: String, unique: true },
//   value: Number,
// });
// const Threshold = mongoose.model("Threshold", ThresholdSchema);

// async function loadThresholds() {
//   try {
//     const docs = await Threshold.find();
//     docs.forEach((d) => (thresholds[d.key] = d.value));
//     if (docs.length) console.log("Thresholds loaded:", thresholds);
//   } catch (err) {
//     console.error("Failed to load thresholds:", err);
//   }
// }
// loadThresholds();

// // ─── Threshold routes ─────────────────────────────────────────────────────────
// app.get("/api/thresholds", (_req, res) => res.json(thresholds));

// app.post("/api/thresholds", async (req, res) => {
//   try {
//     const { LOW, MEDIUM } = req.body;
//     if (LOW === undefined || MEDIUM === undefined)
//       return res.status(400).json({ error: "LOW and MEDIUM are required" });

//     const low = parseFloat(LOW);
//     const medium = parseFloat(MEDIUM);
//     if (isNaN(low) || isNaN(medium) || low <= 0 || medium <= low || medium >= 1)
//       return res.status(400).json({ error: "LOW must be >0, MEDIUM must be >LOW and <1" });

//     thresholds = { LOW: low, MEDIUM: medium };
//     await Threshold.findOneAndUpdate({ key: "LOW" },    { value: low },    { upsert: true });
//     await Threshold.findOneAndUpdate({ key: "MEDIUM" }, { value: medium }, { upsert: true });

//     io.emit("thresholds", thresholds);
//     res.json(thresholds);
//   } catch (err) {
//     console.error("POST /api/thresholds:", err);
//     res.status(500).json({ error: "Failed to save thresholds" });
//   }
// });

// // ─── Live stats ───────────────────────────────────────────────────────────────
// app.post("/api/live-stats", async (req, res) => {
//   try {
//     const { camera = "default", people, capacity, density, densityRatio } = req.body;

//     if (
//       people   === undefined ||
//       capacity === undefined ||
//       !density ||
//       !["LOW", "MEDIUM", "HIGH"].includes(density)
//     ) {
//       return res.status(400).json({ error: "Invalid payload" });
//     }

//     const stat = await CrowdStat.create({
//       camera,
//       people:       Number(people),
//       capacity:     Number(capacity),
//       density,
//       densityRatio: Number(densityRatio) || 0,
//       timestamp:    new Date(),
//     });

//     // Emit to everyone, and also to a camera-specific room
//     io.emit("live", stat);
//     io.to(`cam:${camera}`).emit(`live:${camera}`, stat);

//     if (density === "HIGH") {
//       io.emit("alert", { camera, message: `🚨 HIGH density on ${camera}!` });
//     }

//     res.sendStatus(200);
//   } catch (err) {
//     console.error("POST /api/live-stats:", err);
//     res.status(500).json({ error: "Failed to save stat" });
//   }
// });

// // ─── List all known cameras ───────────────────────────────────────────────────
// app.get("/api/cameras", async (req, res) => {
//   try {
//     const cameras = await CrowdStat.distinct("camera");
//     res.json(cameras);
//   } catch (err) {
//     console.error("GET /api/cameras:", err);
//     res.status(500).json({ error: "Failed to fetch cameras" });
//   }
// });

// // ─── Daily raw data (per camera, paginated) ───────────────────────────────────
// app.get("/api/daily", async (req, res) => {
//   try {
//     const limit  = Math.min(parseInt(req.query.limit)  || 100, 1000);
//     const skip   = parseInt(req.query.skip)  || 0;
//     const filter = req.query.camera ? { camera: req.query.camera } : {};
//     const data   = await CrowdStat.find(filter)
//       .sort({ timestamp: -1 })
//       .skip(skip)
//       .limit(limit);
//     res.json(data);
//   } catch (err) {
//     console.error("GET /api/daily:", err);
//     res.status(500).json({ error: "Failed to fetch data" });
//   }
// });

// // ─── Daily summary (aggregation, optionally per camera) ───────────────────────
// app.get("/api/daily-summary", async (req, res) => {
//   try {
//     const matchStage = req.query.camera
//       ? [{ $match: { camera: req.query.camera } }]
//       : [];

//     const summary = await CrowdStat.aggregate([
//       ...matchStage,
//       {
//         $group: {
//           _id: {
//             date:   { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
//             camera: "$camera",
//           },
//           maxPeople:    { $max: "$people" },
//           avgPeople:    { $avg: "$people" },
//           alerts:       { $sum: { $cond: [{ $eq: ["$density", "HIGH"] }, 1, 0] } },
//           totalRecords: { $sum: 1 },
//         },
//       },
//       { $sort: { "_id.date": -1 } },
//       { $limit: 90 },
//       {
//         $project: {
//           _id:          0,
//           date:         "$_id.date",
//           camera:       "$_id.camera",
//           maxPeople:    1,
//           avgPeople:    { $round: ["$avgPeople", 1] },
//           alerts:       1,
//           totalRecords: 1,
//         },
//       },
//     ]);
//     res.json(summary);
//   } catch (err) {
//     console.error("GET /api/daily-summary:", err);
//     res.status(500).json({ error: "Failed to fetch summary" });
//   }
// });

// // ─── Socket: join camera room ─────────────────────────────────────────────────
// io.on("connection", (socket) => {
//   socket.on("subscribe", (camId) => {
//     socket.join(`cam:${camId}`);
//   });
//   socket.on("unsubscribe", (camId) => {
//     socket.leave(`cam:${camId}`);
//   });
// });

// // ─── Start ────────────────────────────────────────────────────────────────────
// server.listen(5000, () =>
//   console.log("Backend running on http://localhost:5000")
// );




















const express  = require("express");
const mongoose = require("mongoose");
const http     = require("http");
const { Server } = require("socket.io");
const cors     = require("cors");

const CrowdStat = require("./models/CrowdStat");
const { CAMPUS_LOCATIONS } = require("./models/CrowdStat");

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json({ limit: "2mb" }));

// ─── MongoDB ──────────────────────────────────────────────────────────────────
mongoose
  .connect("mongodb://127.0.0.1:27017/crowd")
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.error(" MongoDB error:", err));

// ─── DB write throttle ────────────────────────────────────────────────────────
// Socket "live" events fire on every POST (real-time dashboard updates).
// MongoDB writes happen at most once per camera every 5 seconds.
const DB_WRITE_INTERVAL_MS = 5000;
const lastDbWrite = {};   // { [cameraId]: Date.now() }

// ─── Threshold persistence ────────────────────────────────────────────────────
let thresholds = { LOW: 0.4, MEDIUM: 0.7 };

const ThresholdSchema = new mongoose.Schema({
  key:   { type: String, unique: true },
  value: Number,
});
const Threshold = mongoose.model("Threshold", ThresholdSchema);

async function loadThresholds() {
  try {
    const docs = await Threshold.find();
    docs.forEach((d) => (thresholds[d.key] = d.value));
    if (docs.length) console.log("Thresholds loaded:", thresholds);
  } catch (err) {
    console.error("Failed to load thresholds:", err);
  }
}
loadThresholds();

// ─── Camera → Location registry ───────────────────────────────────────────────
const cameraLocationMap = {};

// ─── Threshold routes ─────────────────────────────────────────────────────────
app.get("/api/thresholds", (_req, res) => res.json(thresholds));

app.post("/api/thresholds", async (req, res) => {
  try {
    const { LOW, MEDIUM } = req.body;
    if (LOW === undefined || MEDIUM === undefined)
      return res.status(400).json({ error: "LOW and MEDIUM are required" });

    const low    = parseFloat(LOW);
    const medium = parseFloat(MEDIUM);
    if (isNaN(low) || isNaN(medium) || low <= 0 || medium <= low || medium >= 1)
      return res.status(400).json({ error: "LOW must be >0, MEDIUM must be >LOW and <1" });

    thresholds = { LOW: low, MEDIUM: medium };
    await Threshold.findOneAndUpdate({ key: "LOW"    }, { value: low    }, { upsert: true });
    await Threshold.findOneAndUpdate({ key: "MEDIUM" }, { value: medium }, { upsert: true });

    io.emit("thresholds", thresholds);
    res.json(thresholds);
  } catch (err) {
    console.error("POST /api/thresholds:", err);
    res.status(500).json({ error: "Failed to save thresholds" });
  }
});

// ─── Campus locations list ────────────────────────────────────────────────────
app.get("/api/locations", (_req, res) => res.json(CAMPUS_LOCATIONS));

// ─── Camera ↔ Location mapping ────────────────────────────────────────────────
app.get("/api/camera-config", (_req, res) => res.json(cameraLocationMap));

app.post("/api/camera-config", (req, res) => {
  const { camera, location } = req.body;
  if (!camera) return res.status(400).json({ error: "camera is required" });
  if (location && !CAMPUS_LOCATIONS.includes(location))
    return res.status(400).json({ error: `Unknown location. Valid: ${CAMPUS_LOCATIONS.join(", ")}` });

  cameraLocationMap[camera] = location || null;
  io.emit("camera-config", cameraLocationMap);
  res.json(cameraLocationMap);
});

// ─── Live stats ───────────────────────────────────────────────────────────────
app.post("/api/live-stats", async (req, res) => {
  try {
    const {
      camera      = "default",
      location,
      people,
      capacity,
      density,
      densityRatio,
    } = req.body;

    // ── Validation ────────────────────────────────────────────
    if (people   === undefined) return res.status(400).json({ error: "people is required" });
    if (capacity === undefined) return res.status(400).json({ error: "capacity is required" });
    if (!density || !["LOW", "MEDIUM", "HIGH"].includes(density))
      return res.status(400).json({ error: "density must be LOW | MEDIUM | HIGH" });

    const cap = Number(capacity);
    if (!Number.isFinite(cap) || cap < 1)
      return res.status(400).json({ error: "capacity must be a positive number from live detection" });

    // Resolve location
    const resolvedLocation =
      (location && CAMPUS_LOCATIONS.includes(location) ? location : null) ||
      cameraLocationMap[camera] ||
      null;

    if (resolvedLocation) cameraLocationMap[camera] = resolvedLocation;

    const statPayload = {
      camera,
      location:     resolvedLocation,
      people:       Number(people),
      capacity:     cap,
      density,
      densityRatio: Number(densityRatio) || 0,
      timestamp:    new Date(),
    };

    // ── Emit live socket event on EVERY POST (real-time UI) ───
    io.emit("live", statPayload);
    io.to(`cam:${camera}`).emit(`live:${camera}`, statPayload);

    if (density === "HIGH") {
      const loc = resolvedLocation ? ` @ ${resolvedLocation}` : "";
      io.emit("alert", {
        camera,
        location: resolvedLocation,
        message:  `🚨 HIGH density on ${camera}${loc}! (${people} people)`,
      });
    }

    // ── Write to MongoDB at most once per camera per 5 seconds ─
    const now       = Date.now();
    const lastWrite = lastDbWrite[camera] || 0;

    if (now - lastWrite >= DB_WRITE_INTERVAL_MS) {
      lastDbWrite[camera] = now;
      await CrowdStat.create(statPayload);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("POST /api/live-stats:", err);
    res.status(500).json({ error: "Failed to process stat" });
  }
});

// ─── List all known cameras ───────────────────────────────────────────────────
app.get("/api/cameras", async (req, res) => {
  try {
    const cameras = await CrowdStat.distinct("camera");
    res.json(cameras);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cameras" });
  }
});

// ─── Live capacity per location ───────────────────────────────────────────────
app.get("/api/live-capacity", async (req, res) => {
  try {
    const latest = await CrowdStat.aggregate([
      { $match: { location: { $ne: null } } },
      { $sort:  { timestamp: -1 } },
      {
        $group: {
          _id:          "$location",
          camera:       { $first: "$camera" },
          people:       { $first: "$people" },
          capacity:     { $first: "$capacity" },
          density:      { $first: "$density" },
          densityRatio: { $first: "$densityRatio" },
          timestamp:    { $first: "$timestamp" },
        },
      },
      {
        $project: {
          _id: 0, location: "$_id",
          camera: 1, people: 1, capacity: 1,
          density: 1, densityRatio: 1, timestamp: 1,
        },
      },
      { $sort: { location: 1 } },
    ]);
    res.json(latest);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch live capacity" });
  }
});

// ─── Daily raw data ───────────────────────────────────────────────────────────
app.get("/api/daily", async (req, res) => {
  try {
    const limit  = Math.min(parseInt(req.query.limit) || 100, 1000);
    const skip   = parseInt(req.query.skip) || 0;
    const filter = {};
    if (req.query.camera)   filter.camera   = req.query.camera;
    if (req.query.location) filter.location = req.query.location;
    const data = await CrowdStat.find(filter)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

// ─── Daily summary ────────────────────────────────────────────────────────────
app.get("/api/daily-summary", async (req, res) => {
  try {
    const matchFilter = {};
    if (req.query.camera)   matchFilter.camera   = req.query.camera;
    if (req.query.location) matchFilter.location = req.query.location;

    const matchStage   = Object.keys(matchFilter).length ? [{ $match: matchFilter }] : [];
    const groupByField = req.query.location ? "$location" : "$camera";

    const summary = await CrowdStat.aggregate([
      ...matchStage,
      {
        $group: {
          _id: {
            date:   { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
            camera: groupByField,
          },
          maxPeople:    { $max: "$people"   },
          avgPeople:    { $avg: "$people"   },
          avgCapacity:  { $avg: "$capacity" },
          maxCapacity:  { $max: "$capacity" },
          alerts:       { $sum: { $cond: [{ $eq: ["$density", "HIGH"] }, 1, 0] } },
          totalRecords: { $sum: 1 },
        },
      },
      { $sort:  { "_id.date": -1 } },
      { $limit: 90 },
      {
        $project: {
          _id:          0,
          date:         "$_id.date",
          camera:       "$_id.camera",
          maxPeople:    1,
          avgPeople:    { $round: ["$avgPeople",   1] },
          avgCapacity:  { $round: ["$avgCapacity", 0] },
          maxCapacity:  1,
          alerts:       1,
          totalRecords: 1,
        },
      },
    ]);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch summary" });
  }
});

// ─── Per-location time-series ─────────────────────────────────────────────────
app.get("/api/location-timeseries/:location", async (req, res) => {
  try {
    const loc = req.params.location;
    if (!CAMPUS_LOCATIONS.includes(loc))
      return res.status(400).json({ error: "Unknown location" });

    const limit = Math.min(parseInt(req.query.limit) || 60, 500);
    const data  = await CrowdStat.find({ location: loc })
      .sort({ timestamp: -1 })
      .limit(limit)
      .select("people capacity density densityRatio timestamp -_id");

    res.json(data.reverse());
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch time-series" });
  }
});

// ─── Socket: join camera room ─────────────────────────────────────────────────
io.on("connection", (socket) => {
  socket.emit("camera-config", cameraLocationMap);
  socket.on("subscribe",   (camId) => socket.join(`cam:${camId}`));
  socket.on("unsubscribe", (camId) => socket.leave(`cam:${camId}`));
});

// ─── Start ────────────────────────────────────────────────────────────────────
server.listen(5000, () =>
  console.log(" Backend running on http://localhost:5000")
);