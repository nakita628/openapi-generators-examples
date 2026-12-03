import { os } from '@orpc/server'
import { InputDateTimeConversionSchema, OutputStringSchema } from '../components'

export const postWorldTime = os
  .route({
    method: 'POST',
    path: '/WorldTime',
    tags: ['DateTime'],
    summary: 'DateTime - Get world time',
    description: 'Convert date and time from one time zone to another',
  })
  .input(InputDateTimeConversionSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
