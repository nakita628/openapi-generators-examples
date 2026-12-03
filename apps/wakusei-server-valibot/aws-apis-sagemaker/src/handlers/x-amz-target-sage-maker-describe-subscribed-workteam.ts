import { os } from '@orpc/server'
import {
  DescribeSubscribedWorkteamRequestSchema,
  DescribeSubscribedWorkteamResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeSubscribedWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
    description:
      'Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace.',
    successDescription: 'Success',
  })
  .input(DescribeSubscribedWorkteamRequestSchema)
  .output(DescribeSubscribedWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
