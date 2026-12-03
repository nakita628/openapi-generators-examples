import { os } from '@orpc/server'
import { DeleteBuildInputSchema } from '../components'

export const postXAmzTargetGameLiftDeleteBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteBuild',
    description:
      '<p>Deletes a build. This operation permanently deletes the build resource and any uploaded build files. Deleting a build does not affect the status of any active fleets using the build, but you can no longer create new fleets with the deleted build.</p> <p>To delete a build, specify the build ID. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html"> Upload a Custom Server Build</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DeleteBuildInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
