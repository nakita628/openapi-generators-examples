import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      studioId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
  )
  .output(ProductionCompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
