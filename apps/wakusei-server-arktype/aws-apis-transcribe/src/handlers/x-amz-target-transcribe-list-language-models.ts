import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLanguageModelsResponseSchema, ModelNameSchema, ModelStatusSchema } from '../components'

export const postXAmzTargetTranscribeListLanguageModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListLanguageModels',
    description:
      '<p>Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned.</p> <p>To get detailed information about a specific custom language model, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StatusEquals?': type(ModelStatusSchema).and(
        type('unknown').describe(
          "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
        ),
      ),
      'NameContains?': type(ModelNameSchema).and(
        type('unknown').describe(
          'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
        ),
      ),
    }),
  )
  .output(ListLanguageModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
