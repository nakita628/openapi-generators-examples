import { os } from '@orpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

export const postCalculateSum = os
  .route({
    method: 'POST',
    path: '/CalculateSum',
    tags: ['Math'],
    summary: 'Math - Calculate sum',
    description: 'Calculate the sum of two or more numbers',
  })
  .input(InputCalculateSeriesSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
