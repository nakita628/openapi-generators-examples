import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StatusEquals: z
        .intersection(
          ModelStatusSchema,
          z
            .any()
            .meta({
              description:
                "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          ModelNameSchema,
          z
            .any()
            .meta({
              description:
                'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLanguageModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
