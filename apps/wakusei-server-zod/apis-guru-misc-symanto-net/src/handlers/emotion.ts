import { os } from '@orpc/server'
import * as z from 'zod'
import { PredictionResultsSchema } from '../components'

export const postEmotion = os
  .route({
    method: 'POST',
    path: '/emotion',
    tags: ['Text Analysis'],
    summary: 'Emotion Analysis',
    description:
      'Detect the emotions of the text.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* joy\n* love\n* sadness\n* surprise\n* uncategorized',
    successDescription: 'Successful Response',
  })
  .input(z.object({ all: z.stringbool().default(false).exactOptional() }))
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
