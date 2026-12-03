import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListBootstrapActionsRouter = t.router({
  postXAmzTargetElasticMapReduceListBootstrapActions: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        ClusterId: v.intersect([
          ClusterIdSchema,
          v.pipe(
            v.any(),
            v.description('The cluster identifier for the bootstrap actions to list.'),
          ),
        ]),
      }),
    )
    .output(ListBootstrapActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
