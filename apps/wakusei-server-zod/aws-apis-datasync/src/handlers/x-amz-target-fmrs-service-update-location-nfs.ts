import { os } from '@orpc/server'
import { UpdateLocationNfsRequestSchema, UpdateLocationNfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateLocationNfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
    description:
      'Updates some of the parameters of a previously created location for Network File System (NFS) access. For information about creating an NFS location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html">Creating a location for NFS</a>.',
    successDescription: 'Success',
  })
  .input(UpdateLocationNfsRequestSchema)
  .output(UpdateLocationNfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
