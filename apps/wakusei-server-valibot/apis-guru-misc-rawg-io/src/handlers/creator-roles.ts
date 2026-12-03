import { os } from '@orpc/server'
import * as v from 'valibot'
import { PositionSchema } from '../components'

export const getCreatorRoles = os
  .route({
    method: 'GET',
    path: '/creator-roles',
    tags: ['creator-roles'],
    summary: 'Get a list of creator positions (jobs).',
  })
  .input(
    v.object({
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
      page_size: v.optional(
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
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PositionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
