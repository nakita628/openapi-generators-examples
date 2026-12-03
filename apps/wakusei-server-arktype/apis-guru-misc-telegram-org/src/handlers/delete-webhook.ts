import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDeleteWebhook = os
  .route({
    method: 'POST',
    path: '/deleteWebhook',
    description:
      'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
  })
  .input(
    type({
      'drop_pending_updates?': type('boolean').describe('Pass *True* to drop all pending updates'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
