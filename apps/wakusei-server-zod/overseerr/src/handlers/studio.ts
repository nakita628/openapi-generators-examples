import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      studioId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2] }),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
