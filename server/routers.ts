import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { contactSubmissions } from "../drizzle/schema";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submitForm: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Invalid email address"),
          company: z.string().optional(),
          subject: z.string().optional(),
          message: z.string().min(10, "Message must be at least 10 characters"),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error("Database not available");
        }

        try {
          await db.insert(contactSubmissions).values({
            name: input.name,
            email: input.email,
            company: input.company || null,
            subject: input.subject || null,
            message: input.message,
            submittedAt: new Date(),
          });

          const notifTitle = `New Contact Form Submission - ${input.name}`;
          const notifContent = `New Contact Form Submission from DEEPLINK Website\n\nName: ${input.name}\nEmail: ${input.email}\nCompany: ${input.company || "Not provided"}\nSubject: ${input.subject || "Not specified"}\n\nMessage:\n${input.message}`;

          await notifyOwner({ title: notifTitle, content: notifContent });

          return { success: true, message: "Thank you for your message!" };
        } catch (error) {
          console.error("Contact form submission error:", error);
          throw new Error("Failed to submit contact form");
        }
      }),
  })
});

export type AppRouter = typeof appRouter;
