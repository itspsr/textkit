// Run only after independently verifying the donor and confirmed Bitcoin transfer.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const [request, transaction] = process.argv.slice(2);
if (!/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(request ?? "") || !/^[\da-f]{64}$/i.test(transaction ?? "")) {
  throw new Error("Usage: node scripts/approve-supporter.mjs REQUEST_UUID CONFIRMED_TXID");
}
const hash = value => createHash("sha256").update(value.toLowerCase()).digest("hex");
const id = hash(request);
const payment = hash(transaction);
const dir = new URL("../docs/support/claims/", import.meta.url);
for (const name of readdirSync(dir).filter(n => n.endsWith(".json"))) {
  const claim = JSON.parse(readFileSync(new URL(name,dir)));
  if (claim.payment === payment && claim.id !== id) throw new Error("Transfer already claimed");
}
writeFileSync(new URL(id + ".json",dir), JSON.stringify({id,tier:"plus",payment}) + "\n",{flag:"wx"});
