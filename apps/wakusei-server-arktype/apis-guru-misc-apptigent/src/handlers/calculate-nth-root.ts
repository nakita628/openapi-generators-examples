import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateNthRoot = os
  .route({
    method: 'POST',
    path: '/CalculateNthRoot',
    tags: ['Math'],
    summary: 'Math - Calculate Nth Root',
    description: 'Calculate the n-th root of a number',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
