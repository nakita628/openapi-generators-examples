import { os } from '@orpc/server'
import * as v from 'valibot'
import { TeamRecordSchema } from '../components'

export const getRecords = os
  .route({
    method: 'GET',
    path: '/records',
    tags: ['games'],
    summary: 'Team records',
    description: 'Get team records by year',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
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
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
