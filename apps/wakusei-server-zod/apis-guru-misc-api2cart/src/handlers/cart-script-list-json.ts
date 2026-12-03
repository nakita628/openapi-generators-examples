import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCartScriptListSchema } from '../components'

export const getCartScriptListJson = os
  .route({
    method: 'GET',
    path: '/cart.script.list.json',
    tags: ['cart'],
    description: 'Get scripts installed to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      page_cursor: z.string().exactOptional(),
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
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      script_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      params: z.string().default('id,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCartScriptListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
