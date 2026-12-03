import { os } from '@orpc/server'
import { OpenAIModelInfoSchema } from '../components'

export const getModels = os
  .route({
    method: 'GET',
    path: '/models',
    summary: ' Models',
    description: 'get models endpoint',
    successDescription: 'Successful Response',
  })
  .output(OpenAIModelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
