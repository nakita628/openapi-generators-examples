import { os } from '@orpc/server'
import * as v from 'valibot'
import { PostPredictionsSchema, PredictionSchema, PredictionsSchema } from '../components'

export const getPredictions = os
  .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(v.string()),
      sortBy: v.optional(v.string()),
      order: v.optional(v.string()),
    }),
  )
  .output(PredictionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPredictions = os
  .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
  .input(PostPredictionsSchema)
  .output(PredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
