import { os } from '@orpc/server'
import * as v from 'valibot'
import { CoachSchema } from '../components'

export const getCoaches = os
  .route({
    method: 'GET',
    path: '/coaches',
    tags: ['coaches'],
    summary: 'Coaching records and history',
    description: 'Coaching history',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      team: v.optional(v.string()),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
      minYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
      maxYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
    }),
  )
  .output(v.array(CoachSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
