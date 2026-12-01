import { os } from '@orpc/server'
import * as z from 'zod'
import { CallbackRequestSchema } from '../components'

export const postCallback = os
  .route({
    method: 'POST',
    path: '/callback',
    tags: ['dummy'],
    description: 'This is the dummy endpoint to generate the model classes',
  })
  .input(CallbackRequestSchema)
  .output(z.string().meta({ description: 'dummy response', examples: ['OK'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
