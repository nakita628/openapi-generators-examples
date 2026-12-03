import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigurationAggregatorName: z.intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the configuration aggregator.' }),
      ),
      Filters: z
        .intersection(
          AggregateConformancePackComplianceFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAggregateComplianceByConformancePacksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
