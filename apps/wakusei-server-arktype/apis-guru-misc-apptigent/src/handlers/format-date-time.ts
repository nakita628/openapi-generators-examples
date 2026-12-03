import { os } from '@orpc/server'
import { InputDateTimeFormatSchema, OutputStringSchema } from '../components'

export const postFormatDateTime = os
  .route({
    method: 'POST',
    path: '/FormatDateTime',
    tags: ['DateTime'],
    summary: 'DateTime - Format date and time',
    description: 'Create a date/time string in a specific format',
  })
  .input(InputDateTimeFormatSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
