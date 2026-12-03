import { os } from '@orpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

export const getActionDescribeSecurityGroupReferences = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSecurityGroupReferences',
    description:
      "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      GroupId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SecurityGroupIdSchema, z.any())),
      ),
      Action: z.literal('DescribeSecurityGroupReferences'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSecurityGroupReferences = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSecurityGroupReferences',
    description:
      "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeSecurityGroupReferences'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
