import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListBootstrapActionsRouter = t.router({
  postXAmzTargetElasticMapReduceListBootstrapActions: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({ description: 'The cluster identifier for the bootstrap actions to list.' }),
        ),
      }),
    )
    .output(ListBootstrapActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
