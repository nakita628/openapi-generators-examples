import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getAtozLetterProgrammes = os
  .route({
    method: 'GET',
    path: '/atoz/{letter}/programmes',
    tags: ['A to Z'],
    summary: 'Programmes by initial title character',
    description: 'Get the Programmes whose title begins with the given initial character.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      letter: v.pipe(v.string(), v.regex(/[a-z](0-9)/)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      initial_child_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      sort: v.literal('title'),
      sort_direction: v.picklist(['asc', 'desc']),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
