import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListClustersResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListClusters',
    description: 'Returns a list of existing clusters.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
