import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CodeRepositoryNameContainsSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CreationTimeSchema,
  ListCodeRepositoriesOutputSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListCodeRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListCodeRepositories',
    description: 'Gets a list of the Git repositories in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only Git repositories that were created after the specified time.',
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only Git repositories that were created before the specified time.',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only Git repositories that were last modified after the specified time.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only Git repositories that were last modified before the specified time.',
        ),
      ),
      'NameContains?': type(CodeRepositoryNameContainsSchema).and(
        type('unknown').describe(
          'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
        ),
      ),
      'SortBy?': type(CodeRepositorySortBySchema).and(
        type('unknown').describe('The field to sort results by. The default is <code>Name</code>.'),
      ),
      'SortOrder?': type(CodeRepositorySortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListCodeRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
