import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AggregateConformancePackComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConformancePacksResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
    description:
      '<p>Returns a list of the conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
        type('unknown').describe('The name of the configuration aggregator.'),
      ),
      'Filters?': type(AggregateConformancePackComplianceFiltersSchema).and(
        type('unknown').describe(
          'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
        ),
      ),
    }),
  )
  .output(DescribeAggregateComplianceByConformancePacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
