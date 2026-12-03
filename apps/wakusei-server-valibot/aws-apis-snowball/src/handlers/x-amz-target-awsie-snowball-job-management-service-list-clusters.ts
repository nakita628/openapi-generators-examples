import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListClustersResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    description:
      "Returns an array of <code>ClusterListEntry</code> objects of the specified length. Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListClustersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
