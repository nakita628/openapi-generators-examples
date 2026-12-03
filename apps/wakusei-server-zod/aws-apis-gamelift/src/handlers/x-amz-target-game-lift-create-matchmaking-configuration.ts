import { os } from '@orpc/server'
import {
  CreateMatchmakingConfigurationInputSchema,
  CreateMatchmakingConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftCreateMatchmakingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
    description:
      '<p>Defines a new matchmaking configuration for use with FlexMatch. Whether your are using FlexMatch with Amazon GameLift hosting or as a standalone matchmaking service, the matchmaking configuration sets out rules for matching players and forming teams. If you\'re also using Amazon GameLift hosting, it defines how to start game sessions for each match. Your matchmaking system can use multiple configurations to handle different game scenarios. All matchmaking requests identify the matchmaking configuration to use and provide player attributes consistent with that configuration. </p> <p>To create a matchmaking configuration, you must provide the following: configuration name and FlexMatch mode (with or without Amazon GameLift hosting); a rule set that specifies how to evaluate players and find acceptable matches; whether player acceptance is required; and the maximum time allowed for a matchmaking attempt. When using FlexMatch with Amazon GameLift hosting, you also need to identify the game session queue to use when starting a game session for the match.</p> <p>In addition, you must set up an Amazon Simple Notification Service topic to receive matchmaking notifications. Provide the topic ARN in the matchmaking configuration.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html"> Design a FlexMatch matchmaker</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Set up FlexMatch event notification</a> </p>',
    successDescription: 'Success',
  })
  .input(CreateMatchmakingConfigurationInputSchema)
  .output(CreateMatchmakingConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
