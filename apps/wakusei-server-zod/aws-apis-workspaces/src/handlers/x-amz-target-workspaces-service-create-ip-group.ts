import { os } from '@orpc/server'
import { CreateIpGroupRequestSchema, CreateIpGroupResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceCreateIpGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
    description:
      "<p>Creates an IP access control group.</p> <p>An IP access control group provides you with the ability to control the IP addresses from which users are allowed to access their WorkSpaces. To specify the CIDR address ranges, add rules to your IP access control group and then associate the group with your directory. You can add rules when you create the group or at any time using <a>AuthorizeIpRules</a>.</p> <p>There is a default IP access control group associated with your directory. If you don't associate an IP access control group with your directory, the default group is used. The default group includes a default rule that allows users to access their WorkSpaces from anywhere. You cannot modify the default IP access control group for your directory.</p>",
    successDescription: 'Success',
  })
  .input(CreateIpGroupRequestSchema)
  .output(CreateIpGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
