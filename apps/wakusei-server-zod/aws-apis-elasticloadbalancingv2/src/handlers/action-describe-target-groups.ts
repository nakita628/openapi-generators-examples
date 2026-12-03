import { os } from '@orpc/server'
import * as z from 'zod'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

export const getActionDescribeTargetGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTargetGroups',
    description:
      'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string().exactOptional(),
      TargetGroupArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TargetGroupArnSchema),
        )
        .exactOptional(),
      Names: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TargetGroupNameSchema),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .exactOptional(),
      Action: z.literal('DescribeTargetGroups'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTargetGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTargetGroups',
    description:
      'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeTargetGroups'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
