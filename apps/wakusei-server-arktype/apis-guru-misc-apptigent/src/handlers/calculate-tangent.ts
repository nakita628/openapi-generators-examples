import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postCalculateTangent = os
  .route({
    method: 'POST',
    path: '/CalculateTangent',
    tags: ['Math'],
    summary: 'Math - Calculate Tangent',
    description: 'Calculate the tangent value of an angle',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
