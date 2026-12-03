import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProductFieldsJson = os
  .route({
    method: 'GET',
    path: '/product.fields.json',
    tags: ['product'],
    description: 'Retrieve all available fields for product item in store.',
    successDescription: 'successful operation',
  })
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
