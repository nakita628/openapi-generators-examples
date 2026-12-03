import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      networkId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
