import { os } from '@orpc/server'
import * as z from 'zod'
import { SchedulesSchema } from '../components'

export const getSchedules = os
  .route({
    method: 'GET',
    path: '/schedules',
    tags: ['schedules'],
    successDescription: 'Returns weekly schedule',
  })
  .input(
    z.object({
      filter: z
        .enum([
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
          'unknown',
          'other',
        ])
        .exactOptional(),
      kids: z.enum(['true', 'false']).exactOptional(),
      sfw: z.enum(['true', 'false']).exactOptional(),
      unapproved: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(SchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
