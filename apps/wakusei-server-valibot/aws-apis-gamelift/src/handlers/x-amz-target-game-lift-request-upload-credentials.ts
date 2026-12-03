import { os } from '@orpc/server'
import {
  RequestUploadCredentialsInputSchema,
  RequestUploadCredentialsOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftRequestUploadCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.RequestUploadCredentials',
    description:
      '<p>Retrieves a fresh set of credentials for use when uploading a new set of game build files to Amazon GameLift\'s Amazon S3. This is done as part of the build creation process; see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">GameSession</a>.</p> <p>To request new credentials, specify the build ID as returned with an initial <code>CreateBuild</code> request. If successful, a new set of credentials are returned, along with the S3 storage location associated with the build ID.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-cli-uploading.html#gamelift-build-cli-uploading-create-build"> Create a Build with Files in S3</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(RequestUploadCredentialsInputSchema)
  .output(RequestUploadCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
