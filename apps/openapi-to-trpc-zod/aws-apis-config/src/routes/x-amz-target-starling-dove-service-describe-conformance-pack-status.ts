import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePackStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackStatus: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConformancePackNames: z
          .intersection(
            ConformancePackNamesListSchema,
            z.any().meta({ description: 'Comma-separated list of conformance pack names.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConformancePackStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
