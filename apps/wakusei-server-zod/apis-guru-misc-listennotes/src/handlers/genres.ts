import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      top_level_only: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(GetGenresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
