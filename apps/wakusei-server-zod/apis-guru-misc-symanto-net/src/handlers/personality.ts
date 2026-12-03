import { os } from '@orpc/server'
import * as z from 'zod'
import { PredictionResultsSchema } from '../components'

export const postPersonality = os
  .route({
    method: 'POST',
    path: '/personality',
    tags: ['Text Analysis'],
    summary: 'Personality Traits',
    description:
      'Predict the personality trait of author of any written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n\n* emotional\n* rational',
    successDescription: 'Successful Response',
  })
  .input(z.object({ all: z.stringbool().default(false).exactOptional() }))
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
