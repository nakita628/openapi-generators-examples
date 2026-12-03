import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePacksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePacks: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConformancePackNames: z
          .intersection(
            ConformancePackNamesListSchema,
            z
              .any()
              .meta({
                description:
                  'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
