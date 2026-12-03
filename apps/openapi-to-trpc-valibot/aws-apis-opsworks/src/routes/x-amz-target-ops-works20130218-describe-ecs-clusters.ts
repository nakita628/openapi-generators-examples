import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEcsClustersResultSchema, StringSchema, StringsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeEcsClustersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeEcsClusters: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          EcsClusterArns: v.intersect([
            StringsSchema,
            v.pipe(v.any(), v.description('A list of ARNs, one for each cluster to be described.')),
          ]),
          StackId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEcsClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
