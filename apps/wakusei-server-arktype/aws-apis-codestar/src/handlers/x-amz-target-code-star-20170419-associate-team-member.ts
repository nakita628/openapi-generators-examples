import { os } from '@orpc/server'
import { AssociateTeamMemberRequestSchema, AssociateTeamMemberResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419AssociateTeamMember = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
    description: 'Adds an IAM user to the team for an AWS CodeStar project.',
    successDescription: 'Success',
  })
  .input(AssociateTeamMemberRequestSchema)
  .output(AssociateTeamMemberResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
