import { os } from '@orpc/server'
import * as z from 'zod'
import { PluginListSchema } from '../components'

export const getCartPluginListJson = os
  .route({
    method: 'GET',
    path: '/cart.plugin.list.json',
    tags: ['cart'],
    description: 'Get list of installed plugins',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      store_key: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          all_plugins: z.int().exactOptional(),
          plugins: z.array(PluginListSchema).exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
