import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NonSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const nonSubscriptionsRouter = t.router({
  postNonSubscriptionsNonSubscriptionAppIdOneTimePurchase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'non-subscription-app-id': Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          non_subscription: NonSubscriptionSchema.annotate({
            description: 'Resource object representing non_subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
