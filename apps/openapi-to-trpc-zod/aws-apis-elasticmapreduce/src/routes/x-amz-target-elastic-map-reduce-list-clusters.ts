import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterStateListSchema, DateSchema, ListClustersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListClustersRouter = t.router({
  postXAmzTargetElasticMapReduceListClusters: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
