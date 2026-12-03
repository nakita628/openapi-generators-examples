import { os } from '@orpc/server'
import {
  UpdateGameSessionQueueInputSchema,
  UpdateGameSessionQueueOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftUpdateGameSessionQueue = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateGameSessionQueue',
    description:
      '<p>Updates the configuration of a game session queue, which determines how the queue processes new game session requests. To update settings, specify the queue name to be updated and provide the new settings. When updating destinations, provide a complete list of destinations. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html"> Using Multi-Region Queues</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateGameSessionQueueInputSchema)
  .output(UpdateGameSessionQueueOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
