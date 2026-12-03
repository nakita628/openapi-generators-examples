import { os } from '@orpc/server'
import {
  DisassociateTeamMemberRequestSchema,
  DisassociateTeamMemberResultSchema,
} from '../components'

export const postXAmzTargetCodeStar20170419DisassociateTeamMember = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
    description:
      "Removes a user from a project. Removing a user from a project also removes the IAM policies from that user that allowed access to the project and its resources. Disassociating a team member does not remove that user's profile from AWS CodeStar. It does not remove the user from IAM.",
    successDescription: 'Success',
  })
  .input(DisassociateTeamMemberRequestSchema)
  .output(DisassociateTeamMemberResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
