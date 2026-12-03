import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      all: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
