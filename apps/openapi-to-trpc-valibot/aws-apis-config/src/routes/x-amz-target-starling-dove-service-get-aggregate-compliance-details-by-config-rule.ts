import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  AwsRegionSchema,
  ComplianceTypeSchema,
  ConfigRuleNameSchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateComplianceDetailsByConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRule: t.procedure
      .input(
        v.object({
          Limit: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ConfigurationAggregatorName: v.intersect([
            ConfigurationAggregatorNameSchema,
            v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
          ]),
          ConfigRuleName: v.intersect([
            ConfigRuleNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the Config rule for which you want compliance information.',
              ),
            ),
          ]),
          AccountId: v.intersect([
            AccountIdSchema,
            v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
          ]),
          AwsRegion: v.intersect([
            AwsRegionSchema,
            v.pipe(v.any(), v.description('The source region from where the data is aggregated.')),
          ]),
          ComplianceType: v.optional(
            v.intersect([
              ComplianceTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(GetAggregateComplianceDetailsByConfigRuleResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
