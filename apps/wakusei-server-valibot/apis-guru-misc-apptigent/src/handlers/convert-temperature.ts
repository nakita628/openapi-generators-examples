import { os } from '@orpc/server'
import { InputConvertTemperatureSchema, OutputNumberSchema } from '../components'

export const postConvertTemperature = os
  .route({
    method: 'POST',
    path: '/ConvertTemperature',
    tags: ['Math'],
    summary: 'Math - Convert temperature',
    description: 'Convert value from one temperature measurement to another',
  })
  .input(InputConvertTemperatureSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
