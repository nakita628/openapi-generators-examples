import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCartMetaDataUnsetJson = os
  .route({
    method: 'DELETE',
    path: '/cart.meta_data.unset.json',
    tags: ['cart'],
    description: 'Unset meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string(),
      id: z.string(),
    }),
  )
  .output(
    z.object({
      result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
