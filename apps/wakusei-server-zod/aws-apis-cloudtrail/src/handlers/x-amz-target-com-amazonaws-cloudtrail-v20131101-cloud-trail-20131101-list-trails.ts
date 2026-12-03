import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTrailsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
    description: 'Lists trails that are in the current account.',
    successDescription: 'Success',
  })
  .input(z.object({ NextToken: z.string().exactOptional() }))
  .output(ListTrailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
