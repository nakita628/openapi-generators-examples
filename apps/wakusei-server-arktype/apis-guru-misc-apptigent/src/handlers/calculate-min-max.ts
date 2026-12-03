import { os } from '@orpc/server'
import { InputCalculateMinMaxSchema, OutputNumberSchema } from '../components'

export const postCalculateMinMax = os
  .route({
    method: 'POST',
    path: '/CalculateMinMax',
    tags: ['Math'],
    summary: 'Math - Calculate minimum or maximum',
    description: 'Calculate the minimum or maximum value in a sequence of numbers',
  })
  .input(InputCalculateMinMaxSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
