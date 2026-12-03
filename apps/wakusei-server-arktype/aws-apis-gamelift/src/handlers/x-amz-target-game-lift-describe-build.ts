import { os } from '@orpc/server'
import { DescribeBuildInputSchema, DescribeBuildOutputSchema } from '../components'

export const postXAmzTargetGameLiftDescribeBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeBuild',
    description:
      '<p>Retrieves properties for a custom game build. To request a build resource, specify a build ID. If successful, an object containing the build properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeBuildInputSchema)
  .output(DescribeBuildOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
