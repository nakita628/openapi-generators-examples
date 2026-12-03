import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InAppSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const inAppSubscriptionsRouter = t.router({
  postInAppSubscriptionsInAppSubscriptionAppIdRetrieve: t.procedure
    .input(z.object({ 'in-app-subscription-app-id': z.string().meta({ examples: [null] }) }))
    .output(
      z
        .object({
          in_app_subscriptions: z
            .array(
              InAppSubscriptionSchema.meta({
                description: 'Resource object representing in_app_subscription',
              }),
            )
            .meta({ description: 'Array of in_app_subscription object\n', examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportReceipt: t.procedure
    .input(z.object({ 'in-app-subscription-app-id': z.string().meta({ examples: [null] }) }))
    .output(
      z
        .object({
          in_app_subscriptions: z
            .array(
              InAppSubscriptionSchema.meta({
                description: 'Resource object representing in_app_subscription',
              }),
            )
            .meta({ description: 'Array of in_app_subscription object\n', examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportSubscription: t.procedure
    .input(z.object({ 'in-app-subscription-app-id': z.string().meta({ examples: [null] }) }))
    .output(
      z
        .object({
          in_app_subscription: InAppSubscriptionSchema.meta({
            description: 'Resource object representing in_app_subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommand: t.procedure
    .input(z.object({ 'in-app-subscription-app-id': z.string().meta({ examples: [null] }) }))
    .output(
      z
        .object({
          in_app_subscription: InAppSubscriptionSchema.meta({
            description: 'Resource object representing in_app_subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
