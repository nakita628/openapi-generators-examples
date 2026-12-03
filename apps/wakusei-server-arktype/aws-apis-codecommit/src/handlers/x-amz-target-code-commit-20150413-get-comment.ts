import { os } from '@orpc/server'
import { GetCommentInputSchema, GetCommentOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetComment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetComment',
    description:
      '<p>Returns the content of a comment made on a change, file, or commit in a repository. </p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetCommentInputSchema)
  .output(GetCommentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
