import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      GroupId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
      ),
      Action: v.literal('DescribeSecurityGroupReferences'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DescribeSecurityGroupReferences'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
