import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateSubtraction = os
  .route({
    method: 'POST',
    path: '/CalculateSubtraction',
    tags: ['Math'],
    summary: 'Math - Calculate Subtraction',
    description: 'Calculate the difference between two numbers',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
