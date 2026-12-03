import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Timeline'],
    summary: 'Get incidents logs.',
    description:
      'By default, provide all incidents. Results are paginated. Some filters can be set via query parameters.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(
    v.object({
      state: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      weboob_id: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
