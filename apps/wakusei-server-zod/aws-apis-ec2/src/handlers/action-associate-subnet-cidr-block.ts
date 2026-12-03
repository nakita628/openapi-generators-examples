import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateSubnetCidrBlock = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateSubnetCidrBlock',
    description:
      'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Ipv6CidrBlock: z.string(),
      SubnetId: z.string(),
      Action: z.literal('AssociateSubnetCidrBlock'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateSubnetCidrBlock = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateSubnetCidrBlock',
    description:
      'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AssociateSubnetCidrBlock'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
