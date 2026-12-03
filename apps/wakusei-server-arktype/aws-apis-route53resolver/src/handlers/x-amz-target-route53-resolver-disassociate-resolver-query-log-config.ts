import { os } from '@orpc/server'
import {
  DisassociateResolverQueryLogConfigRequestSchema,
  DisassociateResolverQueryLogConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    description:
      '<p>Disassociates a VPC from a query logging configuration.</p> <note> <p>Before you can delete a query logging configuration, you must first disassociate all VPCs from the configuration. If you used Resource Access Manager (RAM) to share a query logging configuration with other accounts, VPCs can be disassociated from the configuration in the following ways:</p> <ul> <li> <p>The accounts that you shared the configuration with can disassociate VPCs from the configuration.</p> </li> <li> <p>You can stop sharing the configuration.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(DisassociateResolverQueryLogConfigRequestSchema)
  .output(DisassociateResolverQueryLogConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
