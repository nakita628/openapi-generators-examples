import { os } from '@orpc/server'
import * as z from 'zod'

export const getSchedule = os
  .route({
    method: 'GET',
    path: '/schedule',
    tags: ['Schedule'],
    summary: 'Schedule Collection',
    description:
      'The schedule endpoint produces a linear TV schedule for a given channel and date range.\n\n - The date range supplied must be no larger than 21 days.\n - If no end data is passed the API will default to start date + 24 hours.',
  })
  .input(
    z.object({
      channelId: z.string(),
      start: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00'),
      end: z
        .string()
        .regex(/date-time/)
        .default('2015-05-06T00:00:00')
        .exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
