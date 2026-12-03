import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorName: v.intersect([
        ConfigurationAggregatorNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
      ]),
      Filters: v.optional(
        v.intersect([
          AggregateConformancePackComplianceFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeAggregateComplianceByConformancePacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
