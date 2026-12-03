import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StateEquals: v.optional(
        v.intersect([
          VocabularyStateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          VocabularyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
