import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMatchmakingConfigurationsOutputSchema,
  MatchmakingConfigurationNameListSchema,
  MatchmakingRuleSetNameSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeMatchmakingConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
    description:
      '<p>Retrieves the details of FlexMatch matchmaking configurations. </p> <p>This operation offers the following options: (1) retrieve all matchmaking configurations, (2) retrieve configurations for a specified list, or (3) retrieve all configurations that use a specified rule set name. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a configuration is returned for each requested name. When specifying a list of names, only configurations that currently exist are returned. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/matchmaker-build.html"> Setting up FlexMatch matchmakers</a> </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
