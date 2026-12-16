
import type { RequestHandler } from "express";
import type { ZodType } from "zod";

// Reusable middleware that validates request body using a Zod schema.
export function validateBody(schema: ZodType): RequestHandler {
  return (req, res, next) => {
    // Check incoming request body against the provided schema.
    const validation = schema.safeParse(req.body);

    // If validation fails, return a 400 error response.
    if (!validation.success) {
      res.status(400).json({
        message: "Invalid request data",
        errors: validation.error.issues,
      });

      return;
    }

    // Replace request body with validated data.
    req.body = validation.data;

    // Continue to the next middleware or controller.
    next();
  };
}
