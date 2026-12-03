import { os } from '@orpc/server'
import { GrantAccessRequestSchema, GrantAccessResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218GrantAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.GrantAccess',
    description:
      '<note> <p>This action can be used only with Windows stacks.</p> </note> <p>Grants RDP access to a Windows instance for a specified time period.</p>',
    successDescription: 'Success',
  })
  .input(GrantAccessRequestSchema)
  .output(GrantAccessResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
