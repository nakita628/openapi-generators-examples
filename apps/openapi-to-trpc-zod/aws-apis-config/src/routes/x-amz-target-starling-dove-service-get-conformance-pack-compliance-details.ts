import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackEvaluationFiltersSchema,
  ConformancePackNameSchema,
  GetConformancePackComplianceDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails: t.procedure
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
            ConformancePackEvaluationFiltersSchema,
            z
              .any()
              .meta({ description: 'A <code>ConformancePackEvaluationFilters</code> object.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetConformancePackComplianceDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
