import { os } from '@orpc/server'
import * as v from 'valibot'
import { APIRequestSchema } from '../components'

export const getActivity = os
  .route({
    method: 'GET',
    path: '/activity',
    tags: ['Activity'],
    summary: 'Retrieve a list of API Requests that have been made.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ examples: [10], default: 50 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ examples: [50], default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(APIRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
