import { os } from '@orpc/server'
import * as z from 'zod'
import { PredictionResultsSchema } from '../components'

export const postCommunication = os
  .route({
    method: 'POST',
    path: '/communication',
    tags: ['Text Analysis'],
    summary: 'Communication & Tonality',
    description:
      'Identify the purpose and writing style of a written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n* action-seeking\n* fact-oriented\n* information-seeking\n* self-revealing',
    successDescription: 'Successful Response',
  })
  .input(z.object({ all: z.stringbool().default(false).exactOptional() }))
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
