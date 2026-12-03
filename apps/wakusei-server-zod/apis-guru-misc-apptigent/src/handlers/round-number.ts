import { os } from '@orpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

export const postRoundNumber = os
  .route({
    method: 'POST',
    path: '/RoundNumber',
    tags: ['Math'],
    summary: 'Math - Round number',
    description: 'Round a numeric value up or down',
  })
  .input(InputCalculateNumberSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
