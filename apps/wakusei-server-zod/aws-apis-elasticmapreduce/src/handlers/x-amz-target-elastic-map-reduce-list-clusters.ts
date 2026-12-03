import { os } from '@orpc/server'
import * as z from 'zod'
import { ClusterStateListSchema, DateSchema, ListClustersOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListClusters',
    description:
      'Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      CreatedAfter: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description:
                'The creation date and time beginning value filter for listing clusters.',
            }),
        )
        .exactOptional(),
      CreatedBefore: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description: 'The creation date and time end value filter for listing clusters.',
            }),
        )
        .exactOptional(),
      ClusterStates: z
        .intersection(
          ClusterStateListSchema,
          z
            .any()
            .meta({
              description:
                'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListClustersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
