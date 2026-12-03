import { os } from '@orpc/server'
import { ContainerServicesListResultSchema, GetContainerServicesRequestSchema } from '../components'

export const postXAmzTargetLightsail20161128GetContainerServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServices',
    description:
      'Returns information about one or more of your Amazon Lightsail container services.',
    successDescription: 'Success',
  })
  .input(GetContainerServicesRequestSchema)
  .output(ContainerServicesListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
