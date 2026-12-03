import { os } from '@orpc/server'
import * as v from 'valibot'
import { TeamTalentSchema } from '../components'

export const getTalent = os
  .route({
    method: 'GET',
    path: '/talent',
    tags: ['teams'],
    summary: 'Team talent composite rankings',
    description: 'Team talent composite',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2015 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2015),
        ),
      ),
    }),
  )
  .output(v.array(TeamTalentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
