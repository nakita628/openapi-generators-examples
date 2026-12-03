import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHackathonsComingJson = os
  .route({
    method: 'GET',
    path: '/hackathons/coming.json',
    tags: ['hackathons'],
    summary: 'Return a list of coming hackathons',
    successDescription: 'No response was specified',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHackathonsIdJson = os
  .route({
    method: 'GET',
    path: '/hackathons/{id}.json',
    tags: ['hackathons'],
    summary: 'Return the detail of a given hackathon',
    successDescription: 'No response was specified',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
