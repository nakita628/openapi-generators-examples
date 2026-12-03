import { os } from '@orpc/server'
import {
  GetInstancePortStatesRequestSchema,
  GetInstancePortStatesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetInstancePortStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates',
    description:
      'Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
    successDescription: 'Success',
  })
  .input(GetInstancePortStatesRequestSchema)
  .output(GetInstancePortStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
