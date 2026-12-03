import { os } from '@orpc/server'
import { InputConvertAreaSchema, OutputNumberSchema } from '../components'

export const postConvertArea = os
  .route({
    method: 'POST',
    path: '/ConvertArea',
    tags: ['Math'],
    summary: 'Math - Convert area',
    description: 'Convert value from one area measurement to another',
  })
  .input(InputConvertAreaSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
