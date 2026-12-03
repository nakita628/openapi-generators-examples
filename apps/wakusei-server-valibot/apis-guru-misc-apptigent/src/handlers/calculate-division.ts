import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateDivision = os
  .route({
    method: 'POST',
    path: '/CalculateDivision',
    tags: ['Math'],
    summary: 'Math - Calculate Division',
    description: 'Calculate the quotient of two numbers',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
