import { os } from '@orpc/server'
import * as v from 'valibot'

export const postWebhookCreateJson = os
  .route({
    method: 'POST',
    path: '/webhook.create.json',
    tags: ['webhook'],
    description: 'Create webhook on the store and subscribe to it.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      entity: v.string(),
      action: v.string(),
      callback: v.optional(v.string()),
      label: v.optional(v.string()),
      fields: v.optional(v.optional(v.string(), 'force_all')),
      active: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
