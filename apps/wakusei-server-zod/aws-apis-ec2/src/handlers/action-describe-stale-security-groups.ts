import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStaleSecurityGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStaleSecurityGroups',
    description:
      '[VPC only] Describes the stale security group rules for security groups in a specified VPC. Rules are stale when they reference a deleted security group in the same VPC or in a peer VPC, or if they reference a security group in a peer VPC for which the VPC peering connection has been deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(255),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      VpcId: z.string(),
      Action: z.literal('DescribeStaleSecurityGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStaleSecurityGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStaleSecurityGroups',
    description:
      '[VPC only] Describes the stale security group rules for security groups in a specified VPC. Rules are stale when they reference a deleted security group in the same VPC or in a peer VPC, or if they reference a security group in a peer VPC for which the VPC peering connection has been deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeStaleSecurityGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
