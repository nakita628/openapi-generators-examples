import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateCosine = os
  .route({
    method: 'POST',
    path: '/CalculateCosine',
    tags: ['Math'],
    summary: 'Math - Calculate Cosine',
    description: 'Calculate the cosine value of an angle',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
