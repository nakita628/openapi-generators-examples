import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          Limit: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ConfigurationAggregatorName: z.intersection(
            ConfigurationAggregatorNameSchema,
            z.any().meta({ description: 'The name of the configuration aggregator.' }),
          ),
          ConfigRuleName: z.intersection(
            ConfigRuleNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the Config rule for which you want compliance information.',
              }),
          ),
          AccountId: z.intersection(
            AccountIdSchema,
            z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
          ),
          AwsRegion: z.intersection(
            AwsRegionSchema,
            z.any().meta({ description: 'The source region from where the data is aggregated.' }),
          ),
          ComplianceType: z
            .intersection(
              ComplianceTypeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(GetAggregateComplianceDetailsByConfigRuleResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
