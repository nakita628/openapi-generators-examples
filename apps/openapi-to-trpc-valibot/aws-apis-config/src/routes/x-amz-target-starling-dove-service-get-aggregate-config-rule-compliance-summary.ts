import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigRuleComplianceSummaryFiltersSchema,
  ConfigRuleComplianceSummaryGroupKeySchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConfigRuleComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummary: t.procedure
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
            ConfigRuleComplianceSummaryFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
              ),
            ),
          ]),
        ),
        GroupByKey: v.optional(
          v.intersect([
            ConfigRuleComplianceSummaryGroupKeySchema,
            v.pipe(v.any(), v.description('Groups the result based on ACCOUNT_ID or AWS_REGION.')),
          ]),
        ),
      }),
    )
    .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
