import { os } from '@orpc/server'
import * as v from 'valibot'

export const putWebhookUpdateJson = os
  .route({
    method: 'PUT',
    path: '/webhook.update.json',
    tags: ['webhook'],
    description: 'Update Webhooks parameters.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      callback: v.optional(v.string()),
      label: v.optional(v.string()),
      fields: v.optional(v.string()),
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
        result: v.partial(v.object({ updated: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
