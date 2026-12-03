import { os } from '@orpc/server'
import { UpdateGameSessionInputSchema, UpdateGameSessionOutputSchema } from '../components'

export const postXAmzTargetGameLiftUpdateGameSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateGameSession',
    description:
      '<p>Updates the mutable properties of a game session. </p> <p>To update a game session, specify the game session ID and the values you want to change. </p> <p>If successful, the updated <code>GameSession</code> object is returned. </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateGameSessionInputSchema)
  .output(UpdateGameSessionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
