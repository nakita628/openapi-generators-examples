import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.object({
          Limit: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ConfigurationAggregatorName: v.intersect([
            ConfigurationAggregatorNameSchema,
            v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
          ]),
          Filters: v.optional(
            v.intersect([
              ConfigRuleComplianceFiltersSchema,
              v.pipe(
                v.any(),
                v.description('Filters the results by ConfigRuleComplianceFilters object. '),
              ),
            ]),
          ),
        }),
      )
      .output(DescribeAggregateComplianceByConfigRulesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
