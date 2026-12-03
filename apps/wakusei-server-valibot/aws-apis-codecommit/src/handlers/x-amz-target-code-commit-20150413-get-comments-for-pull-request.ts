import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommitIdSchema,
  GetCommentsForPullRequestOutputSchema,
  PullRequestIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetCommentsForPullRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
    description:
      '<p>Returns comments made on a pull request.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
