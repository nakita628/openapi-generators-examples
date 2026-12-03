import { os } from '@orpc/server'
import * as z from 'zod'

export const postSchedulesPreview = os
  .route({
    method: 'POST',
    path: '/schedules/preview',
    tags: ['schedule'],
    summary: 'preview schedule',
    successDescription: 'List of 5 estimated upcoming execution events (in UTC)',
  })
  .input(
    z.object({
      schedule: z.string(),
      timezone: z.string(),
      cron_version: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.iso.datetime({ offset: true })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
