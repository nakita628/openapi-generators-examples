import { os } from '@orpc/server'
import {
  DisassociateMemberFromGroupRequestSchema,
  DisassociateMemberFromGroupResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDisassociateMemberFromGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
    description: 'Removes a member from a group.',
    successDescription: 'Success',
  })
  .input(DisassociateMemberFromGroupRequestSchema)
  .output(DisassociateMemberFromGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
