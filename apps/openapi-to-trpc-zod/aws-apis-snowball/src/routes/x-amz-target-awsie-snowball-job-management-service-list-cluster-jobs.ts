import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListClusterJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListClusterJobsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description:
                'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
            }),
        ),
      }),
    )
    .output(ListClusterJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
