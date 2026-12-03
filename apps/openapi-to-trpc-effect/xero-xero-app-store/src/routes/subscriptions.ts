import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionSchema, UsageRecordSchema, UsageRecordsListSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(Schema.isUUID()),
          subscriptionItemId: Schema.String.check(Schema.isUUID()),
          quantity: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
          }),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'DateTime in UTC of when the the product was consumed/used' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(Schema.isUUID()),
          subscriptionItemId: Schema.String.check(Schema.isUUID()),
          usageRecordId: Schema.String.check(Schema.isUUID()),
          quantity: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageRecordsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
