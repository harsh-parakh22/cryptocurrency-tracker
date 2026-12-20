const assert = require("assert");
const { requireAdmin } = require("./middleware/auth");

function createMockRes() {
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
  return res;
}

// 1. Unauthenticated request -> 401
{
  const req = {};
  const res = createMockRes();
  let nextCalled = false;
  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.strictEqual(res.statusCode, 401);
  assert.strictEqual(nextCalled, false);
}

// 2. Non-admin user -> 403
{
  const req = { user: { email: "user@example.com", admin: false } };
  const res = createMockRes();
  let nextCalled = false;
  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.strictEqual(res.statusCode, 403);
  assert.strictEqual(nextCalled, false);
}

// 3. Designated admin email -> passes
{
  const req = { user: { email: "harshparakh.me@gmail.com", admin: false } };
  const res = createMockRes();
  let nextCalled = false;
  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.strictEqual(nextCalled, true);
}

// 4. Custom claim admin: true -> passes
{
  const req = { user: { email: "other@example.com", admin: true } };
  const res = createMockRes();
  let nextCalled = false;
  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.strictEqual(nextCalled, true);
}

console.log("All server RBAC tests passed (4/4).");
