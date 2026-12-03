import { os } from '@orpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

export const postCalculateAverage = os
  .route({
    method: 'POST',
    path: '/CalculateAverage',
    tags: ['Math'],
    summary: 'Math - Calculate average',
    description: 'Calculate the average of two or more numbers',
  })
  .input(InputCalculateSeriesSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
