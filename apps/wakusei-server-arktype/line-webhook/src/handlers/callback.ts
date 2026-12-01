import { os } from '@orpc/server'
import { type } from 'arktype'
import { CallbackRequestSchema } from '../components'

export const postCallback = os
  .route({
    method: 'POST',
    path: '/callback',
    tags: ['dummy'],
    description: 'This is the dummy endpoint to generate the model classes',
  })
  .input(CallbackRequestSchema)
  .output(type('string').describe('dummy response'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
