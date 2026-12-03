import { os } from '@orpc/server'
import {
  DescribeGameSessionPlacementInputSchema,
  DescribeGameSessionPlacementOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeGameSessionPlacement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
    description:
      '<p>Retrieves information, including current status, about a game session placement request. </p> <p>To get game session placement details, specify the placement ID.</p> <p>This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling with <code>DescribeGameSessionPlacement</code> should only be used for games in development with low game session usage. </p>',
    successDescription: 'Success',
  })
  .input(DescribeGameSessionPlacementInputSchema)
  .output(DescribeGameSessionPlacementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
