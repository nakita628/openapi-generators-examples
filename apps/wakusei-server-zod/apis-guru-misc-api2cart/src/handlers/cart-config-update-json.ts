import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({}).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
