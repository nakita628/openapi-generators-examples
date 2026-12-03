import { os } from '@orpc/server'
import { PutCommentReactionInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413PutCommentReaction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
    description:
      'Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.',
    successDescription: 'Success',
  })
  .input(PutCommentReactionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
