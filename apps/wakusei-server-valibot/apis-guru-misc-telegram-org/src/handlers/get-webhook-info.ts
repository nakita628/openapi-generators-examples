import { os } from '@orpc/server'
import * as v from 'valibot'
import { WebhookInfoSchema } from '../components'

export const postGetWebhookInfo = os
  .route({
    method: 'POST',
    path: '/getWebhookInfo',
    description:
      'Use this method to get current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api/#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api/#getupdates), will return an object with the *url* field empty.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: WebhookInfoSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
