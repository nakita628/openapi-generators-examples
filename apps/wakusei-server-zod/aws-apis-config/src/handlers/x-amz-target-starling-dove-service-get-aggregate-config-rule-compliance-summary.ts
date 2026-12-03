import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigurationAggregatorName: z.intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the configuration aggregator.' }),
      ),
      Filters: z
        .intersection(
          ConfigRuleComplianceSummaryFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
            }),
        )
        .exactOptional(),
      GroupByKey: z
        .intersection(
          ConfigRuleComplianceSummaryGroupKeySchema,
          z.any().meta({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
