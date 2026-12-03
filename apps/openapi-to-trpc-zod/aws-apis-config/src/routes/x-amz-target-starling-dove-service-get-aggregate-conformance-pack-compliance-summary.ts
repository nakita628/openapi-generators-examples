import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
