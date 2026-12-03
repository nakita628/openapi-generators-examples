import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListInstanceFleetsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceFleetsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceFleets: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z.any().meta({ description: 'The unique identifier of the cluster.' }),
        ),
      }),
    )
    .output(ListInstanceFleetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
