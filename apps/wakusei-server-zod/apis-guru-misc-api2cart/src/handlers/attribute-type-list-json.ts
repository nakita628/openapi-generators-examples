import { os } from '@orpc/server'
import * as z from 'zod'

export const getAttributeTypeListJson = os
  .route({
    method: 'GET',
    path: '/attribute.type.list.json',
    tags: ['attribute'],
    description: 'Get list of supported attributes types',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({ attribute_type: z.array(z.string()).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
