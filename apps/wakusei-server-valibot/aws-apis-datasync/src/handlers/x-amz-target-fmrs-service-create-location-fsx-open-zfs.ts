import { os } from '@orpc/server'
import {
  CreateLocationFsxOpenZfsRequestSchema,
  CreateLocationFsxOpenZfsResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceCreateLocationFsxOpenZfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
    description:
      '<p>Creates an endpoint for an Amazon FSx for OpenZFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-openzfs-location.html">Creating a location for FSx for OpenZFS</a>.</p> <note> <p>Request parameters related to <code>SMB</code> aren\'t supported with the <code>CreateLocationFsxOpenZfs</code> operation.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateLocationFsxOpenZfsRequestSchema)
  .output(CreateLocationFsxOpenZfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
