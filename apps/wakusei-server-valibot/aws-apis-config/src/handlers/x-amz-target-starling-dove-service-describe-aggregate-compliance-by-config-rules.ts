import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorName: v.intersect([
        ConfigurationAggregatorNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
      ]),
      Filters: v.optional(
        v.intersect([
          ConfigRuleComplianceFiltersSchema,
          v.pipe(
            v.any(),
            v.description('Filters the results by ConfigRuleComplianceFilters object. '),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
