import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConformancePackComplianceFiltersSchema,
  ConformancePackNameSchema,
  DescribeConformancePackComplianceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackComplianceRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackCompliance: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConformancePackName: v.intersect([
          ConformancePackNameSchema,
          v.pipe(v.any(), v.description('Name of the conformance pack.')),
        ]),
        Filters: v.optional(
          v.intersect([
            ConformancePackComplianceFiltersSchema,
            v.pipe(
              v.any(),
              v.description('A <code>ConformancePackComplianceFilters</code> object.'),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeConformancePackComplianceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
