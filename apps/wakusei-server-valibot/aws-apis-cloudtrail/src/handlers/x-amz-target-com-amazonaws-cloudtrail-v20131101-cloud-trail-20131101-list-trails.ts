import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTrailsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
    description: 'Lists trails that are in the current account.',
    successDescription: 'Success',
  })
  .input(v.object({ NextToken: v.optional(v.string()) }))
  .output(ListTrailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
