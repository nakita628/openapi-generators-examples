import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCartMetaDataListSchema } from '../components'

export const getCartMetaDataListJson = os
  .route({
    method: 'GET',
    path: '/cart.meta_data.list.json',
    tags: ['cart'],
    description: 'Get entity meta data',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      params: z.string().default('key,value').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCartMetaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
