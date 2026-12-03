import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigurationAggregatorName: z.intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the configuration aggregator.' }),
      ),
      Filters: z
        .intersection(
          AggregateConformancePackComplianceSummaryFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
            }),
        )
        .exactOptional(),
      GroupByKey: z
        .intersection(
          AggregateConformancePackComplianceSummaryGroupKeySchema,
          z
            .any()
            .meta({
              description:
                'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetAggregateConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
