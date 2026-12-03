import { os } from '@orpc/server'
import {
  GetFirewallDomainListRequestSchema,
  GetFirewallDomainListResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetFirewallDomainList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
    description: 'Retrieves the specified firewall domain list.',
    successDescription: 'Success',
  })
  .input(GetFirewallDomainListRequestSchema)
  .output(GetFirewallDomainListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
