import { os } from '@orpc/server'
import * as z from 'zod'
import { DailyUsageResponseSchema } from '../components'

export const getDailyUsageDate = os
  .route({
    method: 'GET',
    path: '/dailyUsage/{date}',
    tags: ['Usage API'],
    summary: 'Get API usage for a requested Date.',
    description: 'An endpoint to obtain information on API usage for a specific day.',
  })
  .input(z.object({ date: z.iso.date().length(10) }))
  .output(DailyUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
