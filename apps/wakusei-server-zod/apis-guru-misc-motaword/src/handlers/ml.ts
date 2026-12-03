import { os } from '@orpc/server'
import { DeliveryPredictionPayloadSchema, DeliveryPredictionResponseSchema } from '../components'

export const postMlDeliveryPrediction = os
  .route({
    method: 'POST',
    path: '/ml/delivery-prediction',
    tags: ['MachineLearning'],
    summary: 'Get a delivery prediction for a project',
    description: 'Get a delivery prediction for a project',
    successDescription: 'Prediction and its probability',
  })
  .input(DeliveryPredictionPayloadSchema)
  .output(DeliveryPredictionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
