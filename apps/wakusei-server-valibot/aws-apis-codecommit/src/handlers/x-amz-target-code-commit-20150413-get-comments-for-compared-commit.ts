import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommitIdSchema,
  GetCommentsForComparedCommitOutputSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetCommentsForComparedCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
    description:
      '<p>Returns information about comments made on the comparison between two commits.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where you want to compare commits.'),
        ),
      ]),
      beforeCommitId: v.optional(
        v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'To establish the directionality of the comparison, the full commit ID of the before commit.',
            ),
          ),
        ]),
      ),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'To establish the directionality of the comparison, the full commit ID of the after commit.',
          ),
        ),
      ]),
    }),
  )
  .output(GetCommentsForComparedCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
