import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      pullRequestId: z.intersection(
        PullRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
          }),
      ),
      repositoryName: z
        .intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({ description: 'The name of the repository that contains the pull request.' }),
        )
        .exactOptional(),
      beforeCommitId: z
        .intersection(
          CommitIdSchema,
          z
            .any()
            .meta({
              description:
                'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
            }),
        )
        .exactOptional(),
      afterCommitId: z
        .intersection(
          CommitIdSchema,
          z
            .any()
            .meta({
              description:
                'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetCommentsForPullRequestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
