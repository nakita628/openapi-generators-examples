import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OmnichannelSubscriptionItemScheduledChangeSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionItemsRouter = t.router({
  getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'omnichannel-subscription-item-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              omnichannel_subscription_item_scheduled_change:
                OmnichannelSubscriptionItemScheduledChangeSchema.annotate({
                  description:
                    'Resource object representing omnichannel_subscription_item_scheduled_change',
                }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
