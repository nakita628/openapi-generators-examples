import { os } from '@orpc/server'
import { UpdateBuildInputSchema, UpdateBuildOutputSchema } from '../components'

export const postXAmzTargetGameLiftUpdateBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateBuild',
    description:
      '<p>Updates metadata in a build resource, including the build name and version. To update the metadata, specify the build ID to update and provide the new values. If successful, a build object containing the updated metadata is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateBuildInputSchema)
  .output(UpdateBuildOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
