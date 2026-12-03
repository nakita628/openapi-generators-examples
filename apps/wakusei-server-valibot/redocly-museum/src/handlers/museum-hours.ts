import { os } from '@orpc/server'
import * as v from 'valibot'
import { MuseumHoursSchema } from '../components'

export const getMuseumHours = os
  .route({
    method: 'GET',
    path: '/museum-hours',
    tags: ['Operations'],
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      startDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2023-02-23'] }),
        ),
      ),
      page: v.optional(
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
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ examples: [15], default: 10 }),
        ),
      ),
    }),
  )
  .output(MuseumHoursSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
