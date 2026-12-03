import { os } from '@orpc/server'
import {
  AssociateMemberToGroupRequestSchema,
  AssociateMemberToGroupResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceAssociateMemberToGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
    description: "Adds a member (user or group) to the group's set.",
    successDescription: 'Success',
  })
  .input(AssociateMemberToGroupRequestSchema)
  .output(AssociateMemberToGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
