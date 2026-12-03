import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterStateListSchema, DateSchema, ListClustersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListClustersRouter = t.router({
  postXAmzTargetElasticMapReduceListClusters: t.procedure
    .input(
      v.partial(
        v.object({
          Marker: v.string(),
          CreatedAfter: v.intersect([
            DateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The creation date and time beginning value filter for listing clusters.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            DateSchema,
            v.pipe(
              v.any(),
              v.description('The creation date and time end value filter for listing clusters.'),
            ),
          ]),
          ClusterStates: v.intersect([
            ClusterStateListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListClustersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
