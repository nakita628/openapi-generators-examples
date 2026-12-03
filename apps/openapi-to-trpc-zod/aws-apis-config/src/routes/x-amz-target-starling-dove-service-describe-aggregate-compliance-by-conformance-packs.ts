import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
