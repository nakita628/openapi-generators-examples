import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigurationAggregatorName: z.intersection(
          ConfigurationAggregatorNameSchema,
          z.any().meta({ description: 'The name of the configuration aggregator.' }),
        ),
        Filters: z
          .intersection(
            ConfigRuleComplianceSummaryFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
              }),
          )
          .exactOptional(),
        GroupByKey: z
          .intersection(
            ConfigRuleComplianceSummaryGroupKeySchema,
            z.any().meta({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetAggregateConfigRuleComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
