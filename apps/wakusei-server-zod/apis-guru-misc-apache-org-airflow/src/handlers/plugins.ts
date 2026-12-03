import { os } from '@orpc/server'
import * as z from 'zod'
import { PluginCollectionSchema } from '../components'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['Plugin'],
    summary: 'Get a list of loaded plugins',
    description: 'Get a list of loaded plugins.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(PluginCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
