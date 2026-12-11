# Approve a TextKit supporter

The donor emails the installation request ID and Bitcoin transaction ID to the maintainer. Independently check the destination, positive amount and confirmation in your wallet. Verify the requester controls the payment, for example by asking for a wallet-signed message containing the request ID. A public transaction ID alone is insufficient. Never request seed words or private keys.

From an up-to-date main branch run `node scripts/approve-supporter.mjs REQUEST_UUID CONFIRMED_TXID`. Review and commit the new JSON under docs/support/claims and push. Process approvals sequentially to avoid duplicate claims. Once Pages deploys, the donor clicks **Check approval**. Only hashed identifiers are published. Reinstallations require manual transfer of approval after verifying the original donor. Offline activations already granted cannot be remotely revoked.
