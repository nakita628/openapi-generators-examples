import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComplianceTypesSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  StringWithCharLimit64Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigRuleName: z.intersection(
          StringWithCharLimit64Schema,
          z
            .any()
            .meta({
              description: 'The name of the Config rule for which you want compliance information.',
            }),
        ),
        ComplianceTypes: z
          .intersection(
            ComplianceTypesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetComplianceDetailsByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
