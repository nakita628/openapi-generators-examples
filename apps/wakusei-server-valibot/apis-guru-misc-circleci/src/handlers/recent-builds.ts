import { os } from '@orpc/server'
import * as v from 'valibot'
import { BuildsSchema } from '../components'

export const getRecentBuilds = os
  .route({
    method: 'GET',
    path: '/recent-builds',
    description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
    successDescription: 'Build summary for each of the last 30 recent builds',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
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
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(BuildsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
