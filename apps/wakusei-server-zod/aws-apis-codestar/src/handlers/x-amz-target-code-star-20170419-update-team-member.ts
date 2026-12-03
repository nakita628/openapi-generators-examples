import { os } from '@orpc/server'
import { UpdateTeamMemberRequestSchema, UpdateTeamMemberResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419UpdateTeamMember = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
    description:
      "Updates a team member's attributes in an AWS CodeStar project. For example, you can change a team member's role in the project, or change whether they have remote access to project resources.",
    successDescription: 'Success',
  })
  .input(UpdateTeamMemberRequestSchema)
  .output(UpdateTeamMemberResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
