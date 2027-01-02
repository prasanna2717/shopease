import { Router } from "express";
import { register, login, refresh, logout, me } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/protect.js";
import { authorize } from "../middlewares/authorize.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", protect, me);


router.get("/admin-test", protect, authorize("admin"), (req, res) => {
  res.json({ success: true, message: "Welcome admin" });
});
export default router;