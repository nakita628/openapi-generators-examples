import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      channelId: type('string'),
      start: type('string').and(/date-time/),
      'end?': type('string').and(/date-time/),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
