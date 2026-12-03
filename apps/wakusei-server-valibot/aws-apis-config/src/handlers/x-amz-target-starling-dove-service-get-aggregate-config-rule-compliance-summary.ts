import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorName: v.intersect([
        ConfigurationAggregatorNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
      ]),
      Filters: v.optional(
        v.intersect([
          ConfigRuleComplianceSummaryFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
            ),
          ),
        ]),
      ),
      GroupByKey: v.optional(
        v.intersect([
          ConfigRuleComplianceSummaryGroupKeySchema,
          v.pipe(v.any(), v.description('Groups the result based on ACCOUNT_ID or AWS_REGION.')),
        ]),
      ),
    }),
  )
  .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
