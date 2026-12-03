import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateAbsolute = os
  .route({
    method: 'POST',
    path: '/CalculateAbsolute',
    tags: ['Math'],
    summary: 'Math - Calculate Absolute',
    description: 'Calculate the absolute value of a number',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
