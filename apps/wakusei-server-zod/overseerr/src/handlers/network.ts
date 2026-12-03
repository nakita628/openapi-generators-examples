import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductionCompanySchema } from '../components'

export const getNetworkNetworkId = os
  .route({
    method: 'GET',
    path: '/network/{networkId}',
    tags: ['tmdb'],
    summary: 'Get TV network details',
    description: 'Returns TV network details in a JSON object.',
    successDescription: 'TV network details',
  })
  .input(
    z.object({
      networkId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
