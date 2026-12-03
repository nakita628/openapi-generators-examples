import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateEgressOnlyInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=CreateEgressOnlyInternetGateway',
    description:
      '[IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      VpcId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateEgressOnlyInternetGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateEgressOnlyInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=CreateEgressOnlyInternetGateway',
    description:
      '[IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateEgressOnlyInternetGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
