import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAnEventSubscriptionParametersSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const eventSubscriptionsRouter = t.router({
  getEventSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    )
    .output(EventSubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSubscriptions: t.procedure
    .input(CreateAnEventSubscriptionParametersSchema)
    .output(EventSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
      }),
    )
    .output(EventSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'deleted']),
            v.description('The status to update the Event Subscription with.'),
          ),
        ),
      }),
    )
    .output(EventSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
