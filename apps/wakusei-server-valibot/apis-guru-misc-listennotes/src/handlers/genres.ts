import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      top_level_only: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ examples: [1], default: 0 }),
        ),
      ),
    }),
  )
  .output(GetGenresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
