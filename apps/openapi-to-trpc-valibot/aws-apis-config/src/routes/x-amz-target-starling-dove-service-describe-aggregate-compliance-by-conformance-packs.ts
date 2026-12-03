import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AggregateConformancePackComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConformancePacksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacks: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
