import { os } from '@orpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

export const postCalculateModulo = os
  .route({
    method: 'POST',
    path: '/CalculateModulo',
    tags: ['Math'],
    summary: 'Math - Calculate Modulo',
    description: 'Calculate the remainder of dividing two numbers',
  })
  .input(InputCalculateNumbersSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
