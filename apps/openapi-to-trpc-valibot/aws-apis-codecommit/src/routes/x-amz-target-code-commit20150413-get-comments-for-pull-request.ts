import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommitIdSchema,
  GetCommentsForPullRequestOutputSchema,
  PullRequestIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentsForPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentsForPullRequest: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        pullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
            ),
          ),
        ]),
        repositoryName: v.optional(
          v.intersect([
            RepositoryNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the repository that contains the pull request.'),
            ),
          ]),
        ),
        beforeCommitId: v.optional(
          v.intersect([
            CommitIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
              ),
            ),
          ]),
        ),
        afterCommitId: v.optional(
          v.intersect([
            CommitIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetCommentsForPullRequestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
