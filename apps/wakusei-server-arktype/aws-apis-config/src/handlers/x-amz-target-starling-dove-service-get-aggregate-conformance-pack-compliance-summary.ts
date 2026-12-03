import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AggregateConformancePackComplianceSummaryFiltersSchema,
  AggregateConformancePackComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConformancePackComplianceSummaryResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
    description:
      '<p>Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region.</p> <note> <p>The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
        type('unknown').describe('The name of the configuration aggregator.'),
      ),
      'Filters?': type(AggregateConformancePackComplianceSummaryFiltersSchema).and(
        type('unknown').describe(
          'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
        ),
      ),
      'GroupByKey?': type(AggregateConformancePackComplianceSummaryGroupKeySchema).and(
        type('unknown').describe(
          'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        ),
      ),
    }),
  )
  .output(GetAggregateConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
