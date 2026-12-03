import { os } from '@orpc/server'
import * as v from 'valibot'

export const getQuery = os
  .route({
    method: 'GET',
    path: '/query',
    tags: ['Query'],
    summary: 'Search results',
    successDescription: 'Search results',
  })
  .input(
    v.object({
      q: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      subdomains: v.optional(v.string()),
      inUrlPrefixes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
