import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreatePayoutLinkRequestSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkSchema,
  PayoutLinkStateSchema,
  PayoutLinksSchema,
} from '../components'

const t = initTRPC.create()

export const payoutLinksRouter = t.router({
  getPayoutLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Array(PayoutLinkStateSchema).check(Schema.isUnique())),
          created_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinks: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePayoutLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(PayoutLinkInitialPropsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayoutLinksPayoutLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinksPayoutLinkIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
