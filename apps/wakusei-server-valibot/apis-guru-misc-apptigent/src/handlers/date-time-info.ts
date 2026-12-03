import { os } from '@orpc/server'
import { InputDateTimeInfoSchema, OutputDateInfoSchema } from '../components'

export const postDateTimeInfo = os
  .route({
    method: 'POST',
    path: '/DateTimeInfo',
    tags: ['DateTime'],
    summary: 'DateTime - Get date and time information',
    description:
      'Retrieve useful date and time information, such as day of year, total seconds and ticks',
  })
  .input(InputDateTimeInfoSchema)
  .output(OutputDateInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
