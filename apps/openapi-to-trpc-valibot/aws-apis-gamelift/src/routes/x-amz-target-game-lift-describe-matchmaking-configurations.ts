import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeMatchmakingConfigurationsOutputSchema,
  MatchmakingConfigurationNameListSchema,
  MatchmakingRuleSetNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingConfigurationsRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmakingConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Names: v.intersect([
            MatchmakingConfigurationNameListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
              ),
            ),
          ]),
          RuleSetName: v.intersect([
            MatchmakingRuleSetNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeMatchmakingConfigurationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
