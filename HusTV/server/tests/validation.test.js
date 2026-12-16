import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  validateCreatePlan,
  validateWatchProgress,
} from "../middleware/validation.js";

// Runs an express-validator chain (ending with `validate`) against a fake request.
const runChain = async (chain, req) => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  let nextCalled = false;

  for (const step of chain) {
    if (typeof step.run === "function") {
      await step.run(req);
    } else {
      step(req, res, () => {
        nextCalled = true;
      });
    }
  }
  return { res, nextCalled };
};

const validPlan = () => ({
  planName: "Premium",
  price: 9.99,
  features: ["4K Ultra HD"],
  connectedDevices: 4,
  duration: "Monthly",
});

describe("validateCreatePlan", () => {
  it("accepts a valid plan", async () => {
    const { res, nextCalled } = await runChain(validateCreatePlan, {
      body: validPlan(),
    });
    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, 200);
  });

  it('accepts "Unlimited" connected devices', async () => {
    const { nextCalled } = await runChain(validateCreatePlan, {
      body: { ...validPlan(), connectedDevices: "Unlimited" },
    });
    assert.equal(nextCalled, true);
  });

  it("rejects a negative price and an unknown duration", async () => {
    const { res, nextCalled } = await runChain(validateCreatePlan, {
      body: { ...validPlan(), price: -1, duration: "Weekly" },
    });
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    const fields = res.body.errors.map((e) => e.field).sort();
    assert.deepEqual(fields, ["duration", "price"]);
  });

  it("requires at least one feature", async () => {
    const { res } = await runChain(validateCreatePlan, {
      body: { ...validPlan(), features: [] },
    });
    assert.equal(res.statusCode, 400);
    assert.ok(res.body.errors.some((e) => e.field === "features"));
  });
});

describe("validateWatchProgress", () => {
  it("rejects a total duration of zero", async () => {
    const { res } = await runChain(validateWatchProgress, {
      params: { videoId: "abc123" },
      body: { watchedDuration: 10, totalDuration: 0 },
    });
    assert.equal(res.statusCode, 400);
    assert.ok(res.body.errors.some((e) => e.field === "totalDuration"));
  });
});
