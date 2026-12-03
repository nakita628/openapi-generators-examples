import { os } from '@orpc/server'
import {
  DeleteTLSInspectionConfigurationRequestSchema,
  DeleteTLSInspectionConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    description: 'Deletes the specified <a>TLSInspectionConfiguration</a>.',
    successDescription: 'Success',
  })
  .input(DeleteTLSInspectionConfigurationRequestSchema)
  .output(DeleteTLSInspectionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
