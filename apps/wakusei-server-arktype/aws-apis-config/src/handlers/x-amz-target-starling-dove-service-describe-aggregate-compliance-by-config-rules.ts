import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
        type('unknown').describe('The name of the configuration aggregator.'),
      ),
      'Filters?': type(ConfigRuleComplianceFiltersSchema).and(
        type('unknown').describe('Filters the results by ConfigRuleComplianceFilters object. '),
      ),
    }),
  )
  .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
