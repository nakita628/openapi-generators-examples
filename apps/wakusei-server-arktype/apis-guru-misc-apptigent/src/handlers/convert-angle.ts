import { os } from '@orpc/server'
import { InputConvertAngleSchema, OutputNumberSchema } from '../components'

export const postConvertAngle = os
  .route({
    method: 'POST',
    path: '/ConvertAngle',
    tags: ['Math'],
    summary: 'Math - Convert angle',
    description: 'Convert value from one angle measurement to another',
  })
  .input(InputConvertAngleSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
