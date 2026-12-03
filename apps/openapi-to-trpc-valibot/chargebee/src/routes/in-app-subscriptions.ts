import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InAppSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const inAppSubscriptionsRouter = t.router({
  postInAppSubscriptionsInAppSubscriptionAppIdRetrieve: t.procedure
    .input(
      v.object({
        'in-app-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          in_app_subscriptions: v.pipe(
            v.array(
              v.pipe(
                InAppSubscriptionSchema,
                v.description('Resource object representing in_app_subscription'),
              ),
            ),
            v.description('Array of in_app_subscription object\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportReceipt: t.procedure
    .input(
      v.object({
        'in-app-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          in_app_subscriptions: v.pipe(
            v.array(
              v.pipe(
                InAppSubscriptionSchema,
                v.description('Resource object representing in_app_subscription'),
              ),
            ),
            v.description('Array of in_app_subscription object\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportSubscription: t.procedure
    .input(
      v.object({
        'in-app-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          in_app_subscription: v.pipe(
            InAppSubscriptionSchema,
            v.description('Resource object representing in_app_subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommand: t.procedure
    .input(
      v.object({
        'in-app-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          in_app_subscription: v.pipe(
            InAppSubscriptionSchema,
            v.description('Resource object representing in_app_subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
