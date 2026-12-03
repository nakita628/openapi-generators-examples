import { os } from '@orpc/server'
import * as z from 'zod'
import { StoreAttributeGroupSchema } from '../components'

export const getAttributeGroupListJson = os
  .route({
    method: 'GET',
    path: '/attribute.group.list.json',
    tags: ['attribute'],
    description: 'Get attribute group list',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,name').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      attribute_set_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.array(StoreAttributeGroupSchema).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
