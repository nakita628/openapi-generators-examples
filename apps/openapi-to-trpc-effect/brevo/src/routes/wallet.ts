import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WalletPassInstallUrlSchema, WalletPassRedeemResponseSchema } from '../components'

const t = initTRPC.create()

export const walletRouter = t.router({
  getWalletPassesPassIdInstallUrlContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          passId: Schema.String.check(Schema.isUUID()),
          contactId: Schema.String,
          byExtId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletPassInstallUrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletPassesInstallationIdRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          installationId: Schema.String.check(Schema.isUUID()),
          amountSpent: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
              jsonSchemaExamples: [45.99],
            }),
          ),
          customData: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
              jsonSchemaExamples: [{ register_id: 'POS-12', cashier: 'Alice' }],
            }),
          ),
          eventTag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
              jsonSchemaExamples: ['Summer2026'],
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
              jsonSchemaExamples: ['Mall of America, Minneapolis'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletPassRedeemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
