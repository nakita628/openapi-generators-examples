import { os } from '@orpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

export const postCalculateVariance = os
  .route({
    method: 'POST',
    path: '/CalculateVariance',
    tags: ['Math'],
    summary: 'Math - Calculate variance',
    description: 'Calculate the statistical variance of two or more numbers',
  })
  .input(InputCalculateSeriesSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
