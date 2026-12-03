import { os } from '@orpc/server'
import { GetGameSessionLogUrlInputSchema, GetGameSessionLogUrlOutputSchema } from '../components'

export const postXAmzTargetGameLiftGetGameSessionLogUrl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.GetGameSessionLogUrl',
    description:
      '<p>Retrieves the location of stored game session logs for a specified game session. When a game session is terminated, Amazon GameLift automatically stores the logs in Amazon S3 and retains them for 14 days. Use this URL to download the logs.</p> <note> <p>See the <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_gamelift">Amazon Web Services Service Limits</a> page for maximum log file sizes. Log files that exceed this limit are not saved.</p> </note> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(GetGameSessionLogUrlInputSchema)
  .output(GetGameSessionLogUrlOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
