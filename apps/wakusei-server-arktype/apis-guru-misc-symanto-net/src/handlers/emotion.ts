import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
