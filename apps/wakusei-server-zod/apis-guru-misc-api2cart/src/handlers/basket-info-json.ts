import { os } from '@orpc/server'
import * as z from 'zod'
import { BasketSchema } from '../components'

export const getBasketInfoJson = os
  .route({
    method: 'GET',
    path: '/basket.info.json',
    tags: ['basket'],
    description: 'Retrieve basket information.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      store_id: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: BasketSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
