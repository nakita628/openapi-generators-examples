import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseAttributeListSchema } from '../components'

export const getAttributeListJson = os
  .route({
    method: 'GET',
    path: '/attribute.list.json',
    tags: ['attribute'],
    description: 'Get attributes list',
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
      type: z.string().exactOptional(),
      attribute_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,name,code,type').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      visible: z.stringbool().exactOptional(),
      required: z.stringbool().exactOptional(),
      system: z.stringbool().exactOptional(),
    }),
  )
  .output(ModelResponseAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
