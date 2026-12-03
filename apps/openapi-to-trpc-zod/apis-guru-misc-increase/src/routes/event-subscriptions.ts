import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAnEventSubscriptionParametersSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const eventSubscriptionsRouter = t.router({
  getEventSubscriptions: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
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
      z.object({
        event_subscription_id: z
          .string()
          .meta({ description: 'The identifier of the Event Subscription.' }),
      }),
    )
    .output(EventSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      z.object({
        event_subscription_id: z
          .string()
          .meta({ description: 'The identifier of the Event Subscription.' }),
        status: z
          .enum(['active', 'disabled', 'deleted'])
          .meta({ description: 'The status to update the Event Subscription with.' })
          .exactOptional(),
      }),
    )
    .output(EventSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
