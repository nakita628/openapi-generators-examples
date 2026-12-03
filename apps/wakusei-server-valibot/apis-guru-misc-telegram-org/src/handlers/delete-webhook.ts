import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteWebhook = os
  .route({
    method: 'POST',
    path: '/deleteWebhook',
    description:
      'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
  })
  .input(
    v.partial(
      v.object({
        drop_pending_updates: v.pipe(
          v.boolean(),
          v.description('Pass *True* to drop all pending updates'),
        ),
      }),
    ),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
