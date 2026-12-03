import { os } from '@orpc/server'
import { UpdateRulesOfIpGroupRequestSchema, UpdateRulesOfIpGroupResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
    description:
      'Replaces the current rules of the specified IP access control group with the specified rules.',
    successDescription: 'Success',
  })
  .input(UpdateRulesOfIpGroupRequestSchema)
  .output(UpdateRulesOfIpGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
