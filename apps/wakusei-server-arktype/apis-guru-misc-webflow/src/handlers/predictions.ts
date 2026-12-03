import { os } from '@orpc/server'
import { type } from 'arktype'
import { PostPredictionsSchema, PredictionSchema, PredictionsSchema } from '../components'

export const getPredictions = os
  .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string'),
      'sortBy?': type('string'),
      'order?': type('string'),
    }),
  )
  .output(PredictionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPredictions = os
  .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
  .input(PostPredictionsSchema)
  .output(PredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
