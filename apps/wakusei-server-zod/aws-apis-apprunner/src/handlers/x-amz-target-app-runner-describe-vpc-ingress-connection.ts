import { os } from '@orpc/server'
import {
  DescribeVpcIngressConnectionRequestSchema,
  DescribeVpcIngressConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDescribeVpcIngressConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
    description: 'Return a full description of an App Runner VPC Ingress Connection resource.',
    successDescription: 'Success',
  })
  .input(DescribeVpcIngressConnectionRequestSchema)
  .output(DescribeVpcIngressConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
