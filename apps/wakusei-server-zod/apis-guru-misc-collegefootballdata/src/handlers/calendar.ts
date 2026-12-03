import { os } from '@orpc/server'
import * as z from 'zod'
import { WeekSchema } from '../components'

export const getCalendar = os
  .route({
    method: 'GET',
    path: '/calendar',
    tags: ['games'],
    summary: 'Season calendar',
    description: 'Get calendar of weeks by season',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(WeekSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
