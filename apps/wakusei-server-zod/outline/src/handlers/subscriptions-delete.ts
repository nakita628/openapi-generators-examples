import { os } from '@orpc/server'
import * as z from 'zod'

export const postSubscriptionsDelete = os
  .route({
    method: 'POST',
    path: '/subscriptions.delete',
    tags: ['Subscriptions'],
    summary: 'Delete a subscription',
    description:
      "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the subscription.' }) }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
