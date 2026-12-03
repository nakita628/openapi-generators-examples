import { os } from '@orpc/server'
import { UpdateCommentInputSchema, UpdateCommentOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UpdateComment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
    description: 'Replaces the contents of a comment.',
    successDescription: 'Success',
  })
  .input(UpdateCommentInputSchema)
  .output(UpdateCommentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
