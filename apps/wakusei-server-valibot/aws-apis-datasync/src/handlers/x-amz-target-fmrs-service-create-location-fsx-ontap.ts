import { os } from '@orpc/server'
import {
  CreateLocationFsxOntapRequestSchema,
  CreateLocationFsxOntapResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceCreateLocationFsxOntap = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
    description:
      'Creates an endpoint for an Amazon FSx for NetApp ONTAP file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html">Creating a location for FSx for ONTAP</a>.',
    successDescription: 'Success',
  })
  .input(CreateLocationFsxOntapRequestSchema)
  .output(CreateLocationFsxOntapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
