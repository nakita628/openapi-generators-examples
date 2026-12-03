import { os } from '@orpc/server'
import { InputNumberRangeSchema, OutputNumberSchema } from '../components'

export const postRandomNumber = os
  .route({
    method: 'POST',
    path: '/RandomNumber',
    tags: ['Math'],
    summary: 'Math - Random number',
    description: 'Generate a random number within a specified range',
  })
  .input(InputNumberRangeSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
