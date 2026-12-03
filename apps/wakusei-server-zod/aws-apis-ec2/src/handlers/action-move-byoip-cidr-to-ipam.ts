import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionMoveByoipCidrToIpam = os
  .route({
    method: 'GET',
    path: '/#Action=MoveByoipCidrToIpam',
    description:
      '<p>Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool.</p> <p>If you already have a BYOIPv4 CIDR with Amazon Web Services, you can move the CIDR to IPAM from a public IPv4 pool. You cannot move an IPv6 CIDR to IPAM. If you are bringing a new IP address to Amazon Web Services for the first time, complete the steps in <a href="https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-byoip-ipam.html">Tutorial: BYOIP address CIDRs to IPAM</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Cidr: z.string(),
      IpamPoolId: z.string(),
      IpamPoolOwner: z.string(),
      Action: z.literal('MoveByoipCidrToIpam'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionMoveByoipCidrToIpam = os
  .route({
    method: 'POST',
    path: '/#Action=MoveByoipCidrToIpam',
    description:
      '<p>Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool.</p> <p>If you already have a BYOIPv4 CIDR with Amazon Web Services, you can move the CIDR to IPAM from a public IPv4 pool. You cannot move an IPv6 CIDR to IPAM. If you are bringing a new IP address to Amazon Web Services for the first time, complete the steps in <a href="https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-byoip-ipam.html">Tutorial: BYOIP address CIDRs to IPAM</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('MoveByoipCidrToIpam'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
