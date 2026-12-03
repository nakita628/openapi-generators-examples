import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceGroups: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        ClusterId: v.intersect([
          ClusterIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the cluster for which to list the instance groups.'),
          ),
        ]),
      }),
    )
    .output(ListInstanceGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
