import { os } from '@orpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

export const postStandardDeviation = os
  .route({
    method: 'POST',
    path: '/StandardDeviation',
    tags: ['Math'],
    summary: 'Math - Calculate standard deviation',
    description: 'Calculate the standard deviation of two or more numbers',
  })
  .input(InputCalculateSeriesSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
