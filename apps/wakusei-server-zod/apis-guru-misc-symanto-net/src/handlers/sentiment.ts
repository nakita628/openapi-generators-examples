import { os } from '@orpc/server'
import * as z from 'zod'
import { PredictionResultsSchema } from '../components'

export const postSentiment = os
  .route({
    method: 'POST',
    path: '/sentiment',
    tags: ['Text Analysis'],
    summary: 'Sentiment Analysis',
    description:
      'Evaluate the overall tonality of the text.\n\nSupported Languages: [`en`, `de`, `es`]\n\nReturned labels:\n* positive\n* negative',
    successDescription: 'Successful Response',
  })
  .input(z.object({ all: z.stringbool().default(false).exactOptional() }))
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
