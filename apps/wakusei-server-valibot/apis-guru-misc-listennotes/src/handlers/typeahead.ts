import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
      show_podcasts: v.optional(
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
      show_genres: v.optional(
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
      safe_mode: v.optional(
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
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
    }),
  )
  .output(TypeaheadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
