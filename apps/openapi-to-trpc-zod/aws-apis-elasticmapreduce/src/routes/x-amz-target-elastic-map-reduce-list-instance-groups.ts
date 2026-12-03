import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceGroups: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the cluster for which to list the instance groups.',
            }),
        ),
      }),
    )
    .output(ListInstanceGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
