import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWebhookCountJson = os
  .route({
    method: 'GET',
    path: '/webhook.count.json',
    tags: ['webhook'],
    description: 'Count registered webhooks on the store.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      entity: v.optional(v.string()),
      action: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ webhook_count: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
