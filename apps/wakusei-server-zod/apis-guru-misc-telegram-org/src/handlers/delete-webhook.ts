import { os } from '@orpc/server'
import * as z from 'zod'

export const postDeleteWebhook = os
  .route({
    method: 'POST',
    path: '/deleteWebhook',
    description:
      'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
  })
  .input(
    z.object({
      drop_pending_updates: z
        .boolean()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
