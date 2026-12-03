import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StatusEquals: v.optional(
        v.intersect([
          ModelStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          ModelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListLanguageModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
