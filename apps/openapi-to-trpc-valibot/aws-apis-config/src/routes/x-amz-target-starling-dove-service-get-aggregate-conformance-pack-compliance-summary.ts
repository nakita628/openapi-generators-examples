import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AggregateConformancePackComplianceSummaryFiltersSchema,
  AggregateConformancePackComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConformancePackComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummary: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
