import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateLogarithm = os
  .route({
    method: 'POST',
    path: '/CalculateLogarithm',
    tags: ['Math'],
    summary: 'Math - Calculate Logarithm',
    description: 'Calculate the logarithm of a number',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
