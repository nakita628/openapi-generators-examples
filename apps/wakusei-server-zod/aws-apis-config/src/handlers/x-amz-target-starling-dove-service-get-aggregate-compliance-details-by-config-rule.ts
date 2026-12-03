import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  AwsRegionSchema,
  ComplianceTypeSchema,
  ConfigRuleNameSchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateComplianceDetailsByConfigRuleResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    description:
      '<p>Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. </p> <note> <p>The results can return an empty result page. But if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
    successDescription: 'Success',
  })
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
            description: 'The name of the Config rule for which you want compliance information.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
