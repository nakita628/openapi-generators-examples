import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateMultiplication = os
  .route({
    method: 'POST',
    path: '/CalculateMultiplication',
    tags: ['Math'],
    summary: 'Math - Calculate Multiplication',
    description: 'Calculate the product of two numbers',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
