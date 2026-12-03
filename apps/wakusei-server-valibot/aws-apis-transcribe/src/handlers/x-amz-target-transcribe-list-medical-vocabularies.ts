import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListMedicalVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

export const postXAmzTargetTranscribeListMedicalVocabularies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListMedicalVocabularies',
    description:
      '<p>Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned.</p> <p>To get detailed information about a specific custom medical vocabulary, use the operation.</p>',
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
              "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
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
              'Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListMedicalVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
