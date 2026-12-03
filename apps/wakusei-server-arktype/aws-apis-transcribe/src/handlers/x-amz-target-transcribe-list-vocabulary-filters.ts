import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'NameContains?': type(VocabularyFilterNameSchema).and(
        type('unknown').describe(
          'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
        ),
      ),
    }),
  )
  .output(ListVocabularyFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
