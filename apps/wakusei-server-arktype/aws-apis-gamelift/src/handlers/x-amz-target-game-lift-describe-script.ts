import { os } from '@orpc/server'
import { DescribeScriptInputSchema, DescribeScriptOutputSchema } from '../components'

export const postXAmzTargetGameLiftDescribeScript = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeScript',
    description:
      '<p>Retrieves properties for a Realtime script. </p> <p>To request a script record, specify the script ID. If successful, an object containing the script properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeScriptInputSchema)
  .output(DescribeScriptOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
