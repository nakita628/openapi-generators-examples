import { os } from '@orpc/server'
import * as v from 'valibot'
import { WalletPassInstallUrlSchema, WalletPassRedeemResponseSchema } from '../components'

export const getWalletPassesPassIdInstallUrlContactId = os
  .route({
    method: 'GET',
    path: '/wallet/passes/{passId}/installUrl/{contactId}',
    tags: ['Wallet'],
    summary: 'Get a pass installation URL for a contact',
    description:
      "Generate a wallet installation URL for a specific contact. The returned URL points to the pass installation page and encodes the pass, contact and organization identifiers as an encrypted token, so it can be shared with the contact (email, SMS, QR code, ...) to add the pass to their Apple Wallet or Google Wallet.\n\nBy default, the `{contactId}` path segment is the numeric Brevo contact ID. To generate an installation URL from a contact's `EXT_ID` attribute (typically an identifier from your own CRM or database) instead, set the `byExtId` query parameter to `true` — the `{contactId}` path segment is then interpreted as the URL-encoded value of the contact's `EXT_ID` attribute. `EXT_ID` is expected to be unique per account; if more than one contact in the account carries the same `EXT_ID`, the request is rejected with `409`.",
    successDescription: 'Installation URL generated successfully.',
  })
  .input(
    v.object({
      passId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contactId: v.string(),
      byExtId: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(WalletPassInstallUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletPassesInstallationIdRedeem = os
  .route({
    method: 'POST',
    path: '/wallet/passes/{installationId}/redeem',
    tags: ['Wallet'],
    summary: 'Redeem a wallet pass',
    description:
      'Record that a wallet pass installation was scanned or redeemed. This issues a `wallet_pass_scanned` event that can trigger automations and update contact segments (for example to track store visits, event attendance or loyalty check-ins). The request body is optional; any details supplied (location, amount spent, event tag, custom data) are carried on the event.',
    successDescription: 'Redemption recorded successfully.',
  })
  .input(
    v.object({
      installationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amountSpent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
          ),
          v.metadata({ examples: [45.99] }),
        ),
      ),
      customData: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
          ),
          v.metadata({ examples: [{ register_id: 'POS-12', cashier: 'Alice' }] }),
        ),
      ),
      eventTag: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
          ),
          v.metadata({ examples: ['Summer2026'] }),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
          ),
          v.metadata({ examples: ['Mall of America, Minneapolis'] }),
        ),
      ),
    }),
  )
  .output(WalletPassRedeemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
