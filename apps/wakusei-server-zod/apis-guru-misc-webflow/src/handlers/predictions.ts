import { os } from '@orpc/server'
import * as z from 'zod'
import { PostPredictionsSchema, PredictionSchema, PredictionsSchema } from '../components'

export const getPredictions = os
  .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
      order: z.string().exactOptional(),
    }),
  )
  .output(PredictionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPredictions = os
  .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
  .input(PostPredictionsSchema)
  .output(PredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
