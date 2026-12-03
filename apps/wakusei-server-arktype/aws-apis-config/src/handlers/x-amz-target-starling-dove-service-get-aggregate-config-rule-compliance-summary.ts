import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigRuleComplianceSummaryFiltersSchema,
  ConfigRuleComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConfigRuleComplianceSummaryResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary',
    description:
      '<p>Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.</p> <note> <p>The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
        type('unknown').describe('The name of the configuration aggregator.'),
      ),
      'Filters?': type(ConfigRuleComplianceSummaryFiltersSchema).and(
        type('unknown').describe(
          'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
        ),
      ),
      'GroupByKey?': type(ConfigRuleComplianceSummaryGroupKeySchema).and(
        type('unknown').describe('Groups the result based on ACCOUNT_ID or AWS_REGION.'),
      ),
    }),
  )
  .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
