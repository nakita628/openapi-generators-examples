import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorName: v.intersect([
        ConfigurationAggregatorNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
      ]),
      Filters: v.optional(
        v.intersect([
          AggregateConformancePackComplianceSummaryFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
            ),
          ),
        ]),
      ),
      GroupByKey: v.optional(
        v.intersect([
          AggregateConformancePackComplianceSummaryGroupKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetAggregateConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
