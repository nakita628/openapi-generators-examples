import { os } from '@orpc/server'
import * as v from 'valibot'
import { SigninSchema } from '../components'

export const getSignins = os
  .route({
    method: 'GET',
    path: '/signins',
    tags: ['Attendees signins'],
    summary: 'Get signin info',
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      less_than: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      return_count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(SigninSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
