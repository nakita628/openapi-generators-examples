import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlayerSchema } from '../components'

export const getRoster = os
  .route({
    method: 'GET',
    path: '/roster',
    tags: ['teams'],
    summary: 'Team rosters',
    description: 'Roster data',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      team: v.optional(v.string()),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2009 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2009),
        ),
      ),
    }),
  )
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
