import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

export const postXAmzTargetTranscribeListVocabularies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListVocabularies',
    description:
      '<p>Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StateEquals: z
        .intersection(
          VocabularyStateSchema,
          z
            .any()
            .meta({
              description:
                "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          VocabularyNameSchema,
          z
            .any()
            .meta({
              description:
                'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
