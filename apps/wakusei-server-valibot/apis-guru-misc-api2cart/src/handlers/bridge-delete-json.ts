import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBridgeDeleteJson = os
  .route({
    method: 'POST',
    path: '/bridge.delete.json',
    tags: ['bridge'],
    description: 'Delete bridge from the store.',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
