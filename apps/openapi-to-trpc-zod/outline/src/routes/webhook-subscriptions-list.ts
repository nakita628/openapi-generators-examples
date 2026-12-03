import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, SortingSchema, WebhookSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsListRouter = t.router({
  postWebhookSubscriptionsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          query: z
            .string()
            .meta({ description: 'Search query to filter webhook subscriptions by name.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(WebhookSubscriptionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
