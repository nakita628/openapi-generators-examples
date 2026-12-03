import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WalletPassInstallUrlSchema, WalletPassRedeemResponseSchema } from '../components'

const t = initTRPC.create()

export const walletRouter = t.router({
  getWalletPassesPassIdInstallUrlContactId: t.procedure
    .input(
      v.object({
        passId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        contactId: v.string(),
        byExtId: v.optional(v.boolean(), false),
      }),
    )
    .output(WalletPassInstallUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletPassesInstallationIdRedeem: t.procedure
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
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
