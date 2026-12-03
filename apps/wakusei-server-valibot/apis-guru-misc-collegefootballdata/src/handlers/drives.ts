import { os } from '@orpc/server'
import * as v from 'valibot'
import { DriveSchema } from '../components'

export const getDrives = os
  .route({
    method: 'GET',
    path: '/drives',
    tags: ['drives'],
    summary: 'Drive data and results',
    description: 'Get game drives',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      seasonType: v.optional(v.optional(v.string(), 'regular')),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
      ),
      week: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(16),
        ),
      ),
      team: v.optional(v.string()),
      offense: v.optional(v.string()),
      defense: v.optional(v.string()),
      conference: v.optional(v.string()),
      offenseConference: v.optional(v.string()),
      defenseConference: v.optional(v.string()),
      classification: v.optional(v.string()),
    }),
  )
  .output(v.array(DriveSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
