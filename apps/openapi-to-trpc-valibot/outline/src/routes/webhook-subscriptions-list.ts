import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema, WebhookSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsListRouter = t.router({
  postWebhookSubscriptionsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            query: v.pipe(
              v.string(),
              v.description('Search query to filter webhook subscriptions by name.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WebhookSubscriptionSchema), pagination: PaginationSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
