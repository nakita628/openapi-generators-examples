import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeletePublicIpv4Pool = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePublicIpv4Pool',
    description:
      'Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PoolId: z.string(),
      Action: z.literal('DeletePublicIpv4Pool'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeletePublicIpv4Pool'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
