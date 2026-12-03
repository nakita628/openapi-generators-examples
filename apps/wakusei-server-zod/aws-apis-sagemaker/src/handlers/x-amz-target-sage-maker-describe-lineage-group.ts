import { os } from '@orpc/server'
import {
  DescribeLineageGroupRequestSchema,
  DescribeLineageGroupResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeLineageGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
    description:
      'Provides a list of properties for the requested lineage group. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeLineageGroupRequestSchema)
  .output(DescribeLineageGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
