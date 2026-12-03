import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListInstanceFleetsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceFleetsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceFleets: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        ClusterId: v.intersect([
          ClusterIdSchema,
          v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
        ]),
      }),
    )
    .output(ListInstanceFleetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
