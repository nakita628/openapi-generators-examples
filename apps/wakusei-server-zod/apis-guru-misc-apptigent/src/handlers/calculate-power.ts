import { os } from '@orpc/server'
import { InputCalculatePowerSchema, OutputNumberSchema } from '../components'

export const postCalculatePower = os
  .route({
    method: 'POST',
    path: '/CalculatePower',
    tags: ['Math'],
    summary: 'Math - Calculate power',
    description: 'Raise number to a specified power',
  })
  .input(InputCalculatePowerSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
