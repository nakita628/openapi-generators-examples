import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CodeRepositoryNameContainsSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CreationTimeSchema,
  ListCodeRepositoriesOutputSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCodeRepositoriesRouter = t.router({
  postXAmzTargetSageMakerListCodeRepositories: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Git repositories that were created after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Git repositories that were created before the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Git repositories that were last modified after the specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Git repositories that were last modified before the specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            CodeRepositoryNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            CodeRepositorySortBySchema,
            v.pipe(
              v.any(),
              v.description('The field to sort results by. The default is <code>Name</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            CodeRepositorySortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListCodeRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
