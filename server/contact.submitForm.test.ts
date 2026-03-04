import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

describe("contact.submitForm", () => {
  it("should successfully submit a contact form", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submitForm({
      name: "John Doe",
      email: "john@example.com",
      company: "Acme Corp",
      subject: "software-development",
      message: "I am interested in your software development services.",
    });

    expect(result).toEqual({
      success: true,
      message: "Thank you for your message!",
    });
  });

  it("should reject submission with invalid email", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submitForm({
        name: "John Doe",
        email: "invalid-email",
        company: "Acme Corp",
        subject: "software-development",
        message: "I am interested in your software development services.",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Invalid email address");
    }
  });

  it("should reject submission with missing required fields", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submitForm({
        name: "",
        email: "john@example.com",
        company: "Acme Corp",
        subject: "software-development",
        message: "I am interested in your software development services.",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Name is required");
    }
  });

  it("should reject submission with message too short", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submitForm({
        name: "John Doe",
        email: "john@example.com",
        company: "Acme Corp",
        subject: "software-development",
        message: "Short",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain(
        "Message must be at least 10 characters"
      );
    }
  });
});
