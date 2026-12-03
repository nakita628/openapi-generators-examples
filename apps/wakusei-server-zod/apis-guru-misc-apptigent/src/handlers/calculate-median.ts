import { os } from '@orpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

export const postCalculateMedian = os
  .route({
    method: 'POST',
    path: '/CalculateMedian',
    tags: ['Math'],
    summary: 'Math - Calculate median',
    description: 'Calculate the median of two or more numbers',
  })
  .input(InputCalculateSeriesSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
