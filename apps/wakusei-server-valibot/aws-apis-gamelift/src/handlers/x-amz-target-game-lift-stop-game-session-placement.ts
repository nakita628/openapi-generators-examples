import { os } from '@orpc/server'
import {
  StopGameSessionPlacementInputSchema,
  StopGameSessionPlacementOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftStopGameSessionPlacement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.StopGameSessionPlacement',
    description:
      'Cancels a game session placement that is in <code>PENDING</code> status. To stop a placement, provide the placement ID values. If successful, the placement is moved to <code>CANCELLED</code> status.',
    successDescription: 'Success',
  })
  .input(StopGameSessionPlacementInputSchema)
  .output(StopGameSessionPlacementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
