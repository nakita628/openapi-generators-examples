import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeletePublicIpv4Pool = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePublicIpv4Pool',
    description:
      'Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PoolId: v.string(),
      Action: v.literal('DeletePublicIpv4Pool'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePublicIpv4Pool = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePublicIpv4Pool',
    description:
      'Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeletePublicIpv4Pool'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
