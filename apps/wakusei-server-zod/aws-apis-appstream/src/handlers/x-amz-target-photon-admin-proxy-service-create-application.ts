import { os } from '@orpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
    description:
      '<p>Creates an application.</p> <p>Applications are an Amazon AppStream 2.0 resource that stores the details about how to launch applications on Elastic fleet streaming instances. An application consists of the launch details, icon, and display name. Applications are associated with an app block that contains the application binaries and other files. The applications assigned to an Elastic fleet are the applications users can launch. </p> <p>This is only supported for Elastic fleets.</p>',
    successDescription: 'Success',
  })
  .input(CreateApplicationRequestSchema)
  .output(CreateApplicationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
