import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NonSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const nonSubscriptionsRouter = t.router({
  postNonSubscriptionsNonSubscriptionAppIdOneTimePurchase: t.procedure
    .input(z.object({ 'non-subscription-app-id': z.string().meta({ examples: [null] }) }))
    .output(
      z
        .object({
          non_subscription: NonSubscriptionSchema.meta({
            description: 'Resource object representing non_subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
