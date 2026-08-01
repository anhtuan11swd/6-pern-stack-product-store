import { aj } from "../lib/arcjet.js";

export default async function arcjetMiddleware(req, res, next) {
  const decision = await aj.protect(req, { requested: 1 });

  if (decision.isDenied()) {
    if (decision.reason.isRateLimit()) {
      return res
        .status(429)
        .json({ message: "Quá nhiều yêu cầu", success: false });
    }
    if (decision.reason.isBot()) {
      return res
        .status(403)
        .json({ message: "Truy cập bot bị từ chối", success: false });
    }
    return res
      .status(403)
      .json({ message: "Truy cập bị từ chối", success: false });
  }

  const spoofed = decision.results.some((result) => result.spoofed);
  if (spoofed) {
    return res
      .status(403)
      .json({ message: "Truy cập bị từ chối", success: false });
  }

  next();
}
