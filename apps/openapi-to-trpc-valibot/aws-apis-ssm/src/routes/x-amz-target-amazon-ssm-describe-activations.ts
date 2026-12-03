import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeActivationsFilterListSchema, DescribeActivationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeActivationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeActivations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            DescribeActivationsFilterListSchema,
            v.pipe(v.any(), v.description('A filter to view information about your activations.')),
          ]),
        }),
      ),
    )
    .output(DescribeActivationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
