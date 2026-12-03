import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateAddition = os
  .route({
    method: 'POST',
    path: '/CalculateAddition',
    tags: ['Math'],
    summary: 'Math - Calculate Addition',
    description: 'Calculate the sum of two numbers',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
