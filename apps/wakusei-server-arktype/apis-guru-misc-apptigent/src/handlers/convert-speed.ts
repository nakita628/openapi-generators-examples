import { os } from '@orpc/server'
import { InputConvertSpeedSchema, OutputNumberSchema } from '../components'

export const postConvertSpeed = os
  .route({
    method: 'POST',
    path: '/ConvertSpeed',
    tags: ['Math'],
    summary: 'Math - Convert speed',
    description: 'Convert value from one speed measurement to another',
  })
  .input(InputConvertSpeedSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
