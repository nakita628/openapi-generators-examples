import { os } from '@orpc/server'
import {
  ImportFirewallDomainsRequestSchema,
  ImportFirewallDomainsResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverImportFirewallDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
    description:
      '<p>Imports domain names from a file into a domain list, for use in a DNS firewall rule group. </p> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(ImportFirewallDomainsRequestSchema)
  .output(ImportFirewallDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
