import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PredictionResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
