import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePacksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePacks: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ConformancePackNames: v.intersect([
            ConformancePackNamesListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
