import { os } from '@orpc/server'
import {
  UpdateMatchmakingConfigurationInputSchema,
  UpdateMatchmakingConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftUpdateMatchmakingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
    description:
      '<p>Updates settings for a FlexMatch matchmaking configuration. These changes affect all matches and game sessions that are created after the update. To update settings, specify the configuration name to be updated and provide the new settings. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html"> Design a FlexMatch matchmaker</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateMatchmakingConfigurationInputSchema)
  .output(UpdateMatchmakingConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
