import { os } from '@orpc/server'
import {
  DeleteGameSessionQueueInputSchema,
  DeleteGameSessionQueueOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDeleteGameSessionQueue = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteGameSessionQueue',
    description:
      'Deletes a game session queue. Once a queue is successfully deleted, unfulfilled <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartGameSessionPlacement.html">StartGameSessionPlacement</a> requests that reference the queue will fail. To delete a queue, specify the queue name.',
    successDescription: 'Success',
  })
  .input(DeleteGameSessionQueueInputSchema)
  .output(DeleteGameSessionQueueOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
