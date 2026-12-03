import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAssociateSubnetCidrBlock = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateSubnetCidrBlock',
    description:
      'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
    successDescription: 'Success',
  })
  .input(
    type({
      Ipv6CidrBlock: type('string'),
      SubnetId: type('string'),
      Action: type("'AssociateSubnetCidrBlock'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'AssociateSubnetCidrBlock'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
