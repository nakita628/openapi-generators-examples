import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWebhookEventsJson = os
  .route({
    method: 'GET',
    path: '/webhook.events.json',
    tags: ['webhook'],
    description: 'List all Webhooks that are available on this store.',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            events: v.array(
              v.partial(
                v.object({ action: v.string(), entity: v.string(), webhook_name: v.string() }),
              ),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
