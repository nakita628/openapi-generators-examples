import { os } from '@orpc/server'
import {
  DescribeComponentConfigurationRecommendationRequestSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    description: 'Describes the recommended monitoring configuration of the component.',
    successDescription: 'Success',
  })
  .input(DescribeComponentConfigurationRecommendationRequestSchema)
  .output(DescribeComponentConfigurationRecommendationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
