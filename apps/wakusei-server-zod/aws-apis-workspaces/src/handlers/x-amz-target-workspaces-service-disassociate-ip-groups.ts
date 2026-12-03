import { os } from '@orpc/server'
import { DisassociateIpGroupsRequestSchema, DisassociateIpGroupsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDisassociateIpGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
    description:
      'Disassociates the specified IP access control group from the specified directory.',
    successDescription: 'Success',
  })
  .input(DisassociateIpGroupsRequestSchema)
  .output(DisassociateIpGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
