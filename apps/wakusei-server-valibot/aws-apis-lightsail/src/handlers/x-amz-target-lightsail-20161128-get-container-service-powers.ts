import { os } from '@orpc/server'
import {
  GetContainerServicePowersRequestSchema,
  GetContainerServicePowersResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetContainerServicePowers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers',
    description:
      '<p>Returns the list of powers that can be specified for your Amazon Lightsail container services.</p> <p>The power specifies the amount of memory, the number of vCPUs, and the base price of the container service.</p>',
    successDescription: 'Success',
  })
  .input(GetContainerServicePowersRequestSchema)
  .output(GetContainerServicePowersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
