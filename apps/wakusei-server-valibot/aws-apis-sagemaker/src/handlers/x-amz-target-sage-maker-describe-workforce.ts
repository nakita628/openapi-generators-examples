import { os } from '@orpc/server'
import { DescribeWorkforceRequestSchema, DescribeWorkforceResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeWorkforce = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeWorkforce',
    description:
      '<p>Lists private workforce information, including workforce name, Amazon Resource Name (ARN), and, if applicable, allowed IP address ranges (<a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">CIDRs</a>). Allowable IP address ranges are the IP addresses that workers can use to access tasks. </p> <important> <p>This operation applies only to private workforces.</p> </important>',
    successDescription: 'Success',
  })
  .input(DescribeWorkforceRequestSchema)
  .output(DescribeWorkforceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
