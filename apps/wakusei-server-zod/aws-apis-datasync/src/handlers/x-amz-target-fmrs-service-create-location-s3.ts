import { os } from '@orpc/server'
import { CreateLocationS3RequestSchema, CreateLocationS3ResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateLocationS3 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationS3',
    description:
      'Creates an endpoint for an Amazon S3 bucket that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-locations-cli.html#create-location-s3-cli">Create an Amazon S3 location</a>.',
    successDescription: 'Success',
  })
  .input(CreateLocationS3RequestSchema)
  .output(CreateLocationS3ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
