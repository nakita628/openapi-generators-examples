import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEventDataStoresResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
    description:
      'Returns information about all event data stores in the account, in the current region.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListEventDataStoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
