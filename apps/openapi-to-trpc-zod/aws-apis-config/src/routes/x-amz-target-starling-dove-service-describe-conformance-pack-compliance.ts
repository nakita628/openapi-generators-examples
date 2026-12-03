import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackComplianceFiltersSchema,
  ConformancePackNameSchema,
  DescribeConformancePackComplianceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackComplianceRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackCompliance: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConformancePackName: z.intersection(
          ConformancePackNameSchema,
          z.any().meta({ description: 'Name of the conformance pack.' }),
        ),
        Filters: z
          .intersection(
            ConformancePackComplianceFiltersSchema,
            z
              .any()
              .meta({ description: 'A <code>ConformancePackComplianceFilters</code> object.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConformancePackComplianceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
