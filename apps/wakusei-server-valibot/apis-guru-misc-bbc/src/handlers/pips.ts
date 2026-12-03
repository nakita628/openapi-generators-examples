import { os } from '@orpc/server'
import * as v from 'valibot'
import { NitroSchema } from '../components'

export const getPips = os
  .route({
    method: 'GET',
    path: '/pips',
    tags: ['feeds'],
    summary: 'Look inside pips entities',
    description: 'Look inside pips entities',
    successDescription: 'Nitro response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
