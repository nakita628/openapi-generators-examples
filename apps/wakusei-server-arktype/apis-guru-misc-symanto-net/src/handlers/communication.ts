import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
