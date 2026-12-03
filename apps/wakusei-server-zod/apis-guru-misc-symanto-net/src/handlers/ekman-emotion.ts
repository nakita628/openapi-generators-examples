import { os } from '@orpc/server'
import * as z from 'zod'
import { PredictionResultsSchema } from '../components'

export const postEkmanEmotion = os
  .route({
    method: 'POST',
    path: '/ekman-emotion',
    tags: ['Text Analysis'],
    summary: 'Emotion Analysis',
    description:
      'Detect the emotions of the text based on Ekman.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* disgust\n* fear\n* joy\n* sadness\n* surprise\n* no-emotion',
    successDescription: 'Successful Response',
  })
  .input(z.object({ all: z.stringbool().default(false).exactOptional() }))
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
