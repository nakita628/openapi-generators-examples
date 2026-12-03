import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetGenresResponseSchema } from '../components'

export const getGenres = os
  .route({
    method: 'GET',
    path: '/genres',
    tags: ['Directory API'],
    summary: 'Fetch a list of podcast genres',
    description:
      'Get a list of podcast genres that are supported in Listen Notes.\nThe genre id can be passed to other endpoints as a parameter to get podcasts in a specific genre,\ne.g., `GET /best_podcasts`, `GET /search`...\nYou may want to cache the list of genres on the client side.\n',
  })
  .input(
    type({
      'top_level_only?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(GetGenresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
