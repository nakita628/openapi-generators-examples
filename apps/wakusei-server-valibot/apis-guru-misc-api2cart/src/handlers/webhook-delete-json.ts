import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteWebhookDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/webhook.delete.json',
    tags: ['webhook'],
    description: 'Delete registered webhook on the store.',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
