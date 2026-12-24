import { txreplaykitGuard } from "../src/txreplaykit.mjs";
import assert from "node:assert/strict";

assert.equal(txreplaykitGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(txreplaykitGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("TxReplayKit guard OK");
