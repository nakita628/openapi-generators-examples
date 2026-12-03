import { os } from '@orpc/server'
import * as z from 'zod'

export const postCartMetaDataSetJson = os
  .route({
    method: 'POST',
    path: '/cart.meta_data.set.json',
    tags: ['cart'],
    description: 'Set meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string(),
      value: z.string(),
      namespace: z.string(),
    }),
  )
  .output(
    z.object({
      result: z.object({ id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
