import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMatchmakingConfigurationsOutputSchema,
  MatchmakingConfigurationNameListSchema,
  MatchmakingRuleSetNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingConfigurationsRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmakingConfigurations: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Names: z
          .intersection(
            MatchmakingConfigurationNameListSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
              }),
          )
          .exactOptional(),
        RuleSetName: z
          .intersection(
            MatchmakingRuleSetNameSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMatchmakingConfigurationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
