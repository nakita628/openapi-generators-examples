import { os } from '@orpc/server'
import { DescribeWorkteamRequestSchema, DescribeWorkteamResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeWorkteam',
    description:
      "Gets information about a specific work team. You can see information such as the create date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN).",
    successDescription: 'Success',
  })
  .input(DescribeWorkteamRequestSchema)
  .output(DescribeWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
