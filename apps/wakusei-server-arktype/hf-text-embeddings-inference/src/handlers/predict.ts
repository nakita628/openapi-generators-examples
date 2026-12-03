import { os } from '@orpc/server'
import { PredictRequestSchema, PredictResponseSchema } from '../components'

export const postPredict = os
  .route({
    method: 'POST',
    path: '/predict',
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Predictions. Returns a 424 status code if the model is not a Sequence Classification model',
    successDescription: 'Predictions',
  })
  .input(PredictRequestSchema)
  .output(PredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
