import { os } from '@orpc/server'
import * as v from 'valibot'
import { CartConfigUpdateSchema } from '../components'

export const putCartConfigUpdateJson = os
  .route({
    method: 'PUT',
    path: '/cart.config.update.json',
    tags: ['cart'],
    description: 'Use this API method to update custom data in client database.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(CartConfigUpdateSchema)
  .output(
    v.partial(
      v.object({
        result: v.object({}),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
