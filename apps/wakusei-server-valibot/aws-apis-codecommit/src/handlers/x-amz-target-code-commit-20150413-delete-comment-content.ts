import { os } from '@orpc/server'
import { DeleteCommentContentInputSchema, DeleteCommentContentOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413DeleteCommentContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
    description:
      'Deletes the content of a comment made on a change, file, or commit in a repository.',
    successDescription: 'Success',
  })
  .input(DeleteCommentContentInputSchema)
  .output(DeleteCommentContentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
