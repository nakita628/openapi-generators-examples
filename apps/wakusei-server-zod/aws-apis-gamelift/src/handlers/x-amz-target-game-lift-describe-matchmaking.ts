import { os } from '@orpc/server'
import { DescribeMatchmakingInputSchema, DescribeMatchmakingOutputSchema } from '../components'

export const postXAmzTargetGameLiftDescribeMatchmaking = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeMatchmaking',
    description:
      '<p>Retrieves one or more matchmaking tickets. Use this operation to retrieve ticket information, including--after a successful match is made--connection information for the resulting new game session. </p> <p>To request matchmaking tickets, provide a list of up to 10 ticket IDs. If the request is successful, a ticket object is returned for each requested ID that currently exists.</p> <p>This operation is not designed to be continually called to track matchmaking ticket status. This practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, set up an Amazon Simple Notification Service to receive notifications, and provide the topic ARN in the matchmaking configuration.</p> <p/> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-client.html"> Add FlexMatch to a game client</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Set Up FlexMatch event notification</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeMatchmakingInputSchema)
  .output(DescribeMatchmakingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
