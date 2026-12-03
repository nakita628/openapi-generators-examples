import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListVocabularyFiltersResponseSchema, VocabularyFilterNameSchema } from '../components'

export const postXAmzTargetTranscribeListVocabularyFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListVocabularyFilters',
    description:
      '<p>Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary filter, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      NameContains: v.optional(
        v.intersect([
          VocabularyFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListVocabularyFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
