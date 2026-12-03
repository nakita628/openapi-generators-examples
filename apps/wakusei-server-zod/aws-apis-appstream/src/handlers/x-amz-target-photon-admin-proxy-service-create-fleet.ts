import { os } from '@orpc/server'
import { CreateFleetRequestSchema, CreateFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
    description:
      'Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops.',
    successDescription: 'Success',
  })
  .input(CreateFleetRequestSchema)
  .output(CreateFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
