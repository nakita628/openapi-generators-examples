import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEventDataStoresResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
    description:
      'Returns information about all event data stores in the account, in the current region.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListEventDataStoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
