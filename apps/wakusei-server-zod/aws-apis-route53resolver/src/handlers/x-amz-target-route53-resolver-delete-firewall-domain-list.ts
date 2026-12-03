import { os } from '@orpc/server'
import {
  DeleteFirewallDomainListRequestSchema,
  DeleteFirewallDomainListResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDeleteFirewallDomainList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
    description: 'Deletes the specified domain list. ',
    successDescription: 'Success',
  })
  .input(DeleteFirewallDomainListRequestSchema)
  .output(DeleteFirewallDomainListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
