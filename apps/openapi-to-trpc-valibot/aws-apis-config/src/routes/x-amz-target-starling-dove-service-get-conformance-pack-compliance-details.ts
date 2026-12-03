import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConformancePackEvaluationFiltersSchema,
  ConformancePackNameSchema,
  GetConformancePackComplianceDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails: t.procedure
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
            ConformancePackEvaluationFiltersSchema,
            v.pipe(
              v.any(),
              v.description('A <code>ConformancePackEvaluationFilters</code> object.'),
            ),
          ]),
        ),
      }),
    )
    .output(GetConformancePackComplianceDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
