import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only Git repositories that were created after the specified time.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only Git repositories that were created before the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only Git repositories that were last modified after the specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only Git repositories that were last modified before the specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          CodeRepositoryNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          CodeRepositorySortBySchema,
          v.pipe(
            v.any(),
            v.description('The field to sort results by. The default is <code>Name</code>.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          CodeRepositorySortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListCodeRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
