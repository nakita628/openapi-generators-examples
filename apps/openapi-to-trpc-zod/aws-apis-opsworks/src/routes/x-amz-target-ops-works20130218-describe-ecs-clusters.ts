import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEcsClustersResultSchema, StringSchema, StringsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeEcsClustersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeEcsClusters: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EcsClusterArns: z
          .intersection(
            StringsSchema,
            z.any().meta({ description: 'A list of ARNs, one for each cluster to be described.' }),
          )
          .exactOptional(),
        StackId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEcsClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
