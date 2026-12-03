import { os } from '@orpc/server'
import * as v from 'valibot'
import { DailyUsageResponseSchema } from '../components'

export const getDailyUsageDate = os
  .route({
    method: 'GET',
    path: '/dailyUsage/{date}',
    tags: ['Usage API'],
    summary: 'Get API usage for a requested Date.',
    description: 'An endpoint to obtain information on API usage for a specific day.',
  })
  .input(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.codePoints(10),
      ),
    }),
  )
  .output(DailyUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
