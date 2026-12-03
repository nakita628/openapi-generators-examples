import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAttributeTypeListJson = os
  .route({
    method: 'GET',
    path: '/attribute.type.list.json',
    tags: ['attribute'],
    description: 'Get list of supported attributes types',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ attribute_type: v.array(v.string()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
