import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListClusterJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListClusterJobsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ClusterId: v.intersect([
          ClusterIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(ListClusterJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
