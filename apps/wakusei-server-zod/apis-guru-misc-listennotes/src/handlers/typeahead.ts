import { os } from '@orpc/server'
import * as z from 'zod'
import { TypeaheadResponseSchema } from '../components'

export const getTypeahead = os
  .route({
    method: 'GET',
    path: '/typeahead',
    tags: ['Search API'],
    summary: 'Typeahead search',
    description: 'Suggest search terms, podcast genres, and podcasts.',
  })
  .input(
    z.object({
      q: z.string().meta({ examples: ['star wars'] }),
      show_podcasts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [1] })
        .exactOptional(),
      show_genres: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [1] })
        .exactOptional(),
      safe_mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(TypeaheadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
