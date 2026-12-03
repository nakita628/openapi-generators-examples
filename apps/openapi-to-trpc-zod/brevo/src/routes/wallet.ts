import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WalletPassInstallUrlSchema, WalletPassRedeemResponseSchema } from '../components'

const t = initTRPC.create()

export const walletRouter = t.router({
  getWalletPassesPassIdInstallUrlContactId: t.procedure
    .input(
      z.object({
        passId: z.uuid(),
        contactId: z.string(),
        byExtId: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(WalletPassInstallUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletPassesInstallationIdRedeem: t.procedure
    .input(
      z.object({
        installationId: z.uuid(),
        amountSpent: z
          .float32()
          .meta({
            description:
              'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
            examples: [45.99],
          })
          .exactOptional(),
        customData: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
            examples: [{ register_id: 'POS-12', cashier: 'Alice' }],
          })
          .exactOptional(),
        eventTag: z
          .string()
          .meta({
            description:
              'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
            examples: ['Summer2026'],
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
            examples: ['Mall of America, Minneapolis'],
          })
          .exactOptional(),
      }),
    )
    .output(WalletPassRedeemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
