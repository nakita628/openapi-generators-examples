import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteModelResponseSchema, ListModelsResponseSchema, ModelSchema } from '../components'

export const getModels = os
  .route({
    method: 'GET',
    path: '/models',
    tags: ['OpenAI'],
    summary:
      'Lists the currently available models, and provides basic information about each one such as the owner and availability.',
  })
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModel = os
  .route({
    method: 'GET',
    path: '/models/{model}',
    tags: ['OpenAI'],
    summary:
      'Retrieves a model instance, providing basic information about the model such as the owner and permissioning.',
  })
  .input(type({ model: type('string') }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModel = os
  .route({
    method: 'DELETE',
    path: '/models/{model}',
    tags: ['OpenAI'],
    summary: 'Delete a fine-tuned model. You must have the Owner role in your organization.',
  })
  .input(type({ model: type('string') }))
  .output(DeleteModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
