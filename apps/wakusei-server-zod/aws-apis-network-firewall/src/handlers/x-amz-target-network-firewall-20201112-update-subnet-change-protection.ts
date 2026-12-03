import { os } from '@orpc/server'
import {
  UpdateSubnetChangeProtectionRequestSchema,
  UpdateSubnetChangeProtectionResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    description: '<p/>',
    successDescription: 'Success',
  })
  .input(UpdateSubnetChangeProtectionRequestSchema)
  .output(UpdateSubnetChangeProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
