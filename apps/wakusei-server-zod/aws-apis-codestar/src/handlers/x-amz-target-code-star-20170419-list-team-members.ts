import { os } from '@orpc/server'
import { ListTeamMembersRequestSchema, ListTeamMembersResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419ListTeamMembers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
    description: 'Lists all team members associated with a project.',
    successDescription: 'Success',
  })
  .input(ListTeamMembersRequestSchema)
  .output(ListTeamMembersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
