import { os } from '@orpc/server'
import { InputConvertDistanceSchema, OutputNumberSchema } from '../components'

export const postConvertDistance = os
  .route({
    method: 'POST',
    path: '/ConvertDistance',
    tags: ['Math'],
    summary: 'Math - Convert distance',
    description: 'Convert value from one distance measurement to another',
  })
  .input(InputConvertDistanceSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
