import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateSine = os
  .route({
    method: 'POST',
    path: '/CalculateSine',
    tags: ['Math'],
    summary: 'Math - Calculate Sine',
    description: 'Calculate the sine value of an angle',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
