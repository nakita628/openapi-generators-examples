import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
