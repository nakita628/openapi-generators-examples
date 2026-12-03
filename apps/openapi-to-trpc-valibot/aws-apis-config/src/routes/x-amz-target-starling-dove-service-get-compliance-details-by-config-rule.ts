import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComplianceTypesSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  StringWithCharLimit64Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConfigRuleName: v.intersect([
          StringWithCharLimit64Schema,
          v.pipe(
            v.any(),
            v.description('The name of the Config rule for which you want compliance information.'),
          ),
        ]),
        ComplianceTypes: v.optional(
          v.intersect([
            ComplianceTypesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetComplianceDetailsByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
