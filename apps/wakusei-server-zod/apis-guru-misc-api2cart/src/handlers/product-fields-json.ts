import { os } from '@orpc/server'
import * as z from 'zod'

export const getProductFieldsJson = os
  .route({
    method: 'GET',
    path: '/product.fields.json',
    tags: ['product'],
    description: 'Retrieve all available fields for product item in store.',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({}).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
