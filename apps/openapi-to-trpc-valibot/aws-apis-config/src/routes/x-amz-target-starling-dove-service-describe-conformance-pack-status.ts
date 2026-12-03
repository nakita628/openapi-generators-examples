import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePackStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackStatus: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ConformancePackNames: v.intersect([
            ConformancePackNamesListSchema,
            v.pipe(v.any(), v.description('Comma-separated list of conformance pack names.')),
          ]),
        }),
      ),
    )
    .output(DescribeConformancePackStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
