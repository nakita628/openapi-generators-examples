import { os } from '@orpc/server'
import { CreateAppBlockRequestSchema, CreateAppBlockResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateAppBlock = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
    description:
      '<p>Creates an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
    successDescription: 'Success',
  })
  .input(CreateAppBlockRequestSchema)
  .output(CreateAppBlockResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
