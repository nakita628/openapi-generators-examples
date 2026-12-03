import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      networkId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
