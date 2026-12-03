import { os } from '@orpc/server'
import * as v from 'valibot'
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
