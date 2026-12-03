import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NonSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const nonSubscriptionsRouter = t.router({
  postNonSubscriptionsNonSubscriptionAppIdOneTimePurchase: t.procedure
    .input(
      v.object({ 'non-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    )
    .output(
      v.pipe(
        v.object({
          non_subscription: v.pipe(
            NonSubscriptionSchema,
            v.description('Resource object representing non_subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
