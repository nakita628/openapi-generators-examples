import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigRuleComplianceFiltersSchema,
  ConfigurationAggregatorNameSchema,
  DescribeAggregateComplianceByConfigRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesRouter = t.router(
  {
    postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRules: t.procedure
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
              ConfigRuleComplianceFiltersSchema,
              z
                .any()
                .meta({
                  description: 'Filters the results by ConfigRuleComplianceFilters object. ',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
