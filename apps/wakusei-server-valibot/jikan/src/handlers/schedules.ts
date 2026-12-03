import { os } from '@orpc/server'
import * as v from 'valibot'
import { SchedulesSchema } from '../components'

export const getSchedules = os
  .route({
    method: 'GET',
    path: '/schedules',
    tags: ['schedules'],
    successDescription: 'Returns weekly schedule',
  })
  .input(
    v.object({
      filter: v.optional(
        v.picklist([
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
          'unknown',
          'other',
        ]),
      ),
      kids: v.optional(v.picklist(['true', 'false'])),
      sfw: v.optional(v.picklist(['true', 'false'])),
      unapproved: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      limit: v.optional(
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
  .output(SchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
