import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBridgeUpdateJson = os
  .route({
    method: 'POST',
    path: '/bridge.update.json',
    tags: ['bridge'],
    description: 'Update bridge in the store.',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
