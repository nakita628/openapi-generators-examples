import { os } from '@orpc/server'
import {
  DeleteMatchmakingConfigurationInputSchema,
  DeleteMatchmakingConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDeleteMatchmakingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
    description:
      'Permanently removes a FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking configuration cannot be deleted if it is being used in any active matchmaking tickets.',
    successDescription: 'Success',
  })
  .input(DeleteMatchmakingConfigurationInputSchema)
  .output(DeleteMatchmakingConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
