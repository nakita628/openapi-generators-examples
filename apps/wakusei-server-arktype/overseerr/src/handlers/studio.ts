import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductionCompanySchema } from '../components'

export const getStudioStudioId = os
  .route({
    method: 'GET',
    path: '/studio/{studioId}',
    tags: ['tmdb'],
    summary: 'Get movie studio details',
    description: 'Returns movie studio details in a JSON object.',
    successDescription: 'Movie studio details',
  })
  .input(
    type({
      studioId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
