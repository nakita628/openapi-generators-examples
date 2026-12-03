import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateSquareRoot = os
  .route({
    method: 'POST',
    path: '/CalculateSquareRoot',
    tags: ['Math'],
    summary: 'Math - Calculate Square Root',
    description: 'Calculate the square root of a number',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
