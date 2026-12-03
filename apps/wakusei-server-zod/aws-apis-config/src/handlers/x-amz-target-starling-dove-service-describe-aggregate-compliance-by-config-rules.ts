import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigRuleComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConfigRulesResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    description:
      '<p>Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. </p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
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
      Filters: z
        .intersection(
          ConfigRuleComplianceFiltersSchema,
          z
            .any()
            .meta({ description: 'Filters the results by ConfigRuleComplianceFilters object. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
