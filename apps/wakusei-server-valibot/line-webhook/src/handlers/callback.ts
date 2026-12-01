import { os } from '@orpc/server'
import * as v from 'valibot'
import { CallbackRequestSchema } from '../components'

export const postCallback = os
  .route({
    method: 'POST',
    path: '/callback',
    tags: ['dummy'],
    description: 'This is the dummy endpoint to generate the model classes',
  })
  .input(CallbackRequestSchema)
  .output(v.pipe(v.string(), v.description('dummy response'), v.metadata({ examples: ['OK'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
