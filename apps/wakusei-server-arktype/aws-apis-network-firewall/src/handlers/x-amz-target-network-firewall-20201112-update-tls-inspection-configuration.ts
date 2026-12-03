import { os } from '@orpc/server'
import {
  UpdateTLSInspectionConfigurationRequestSchema,
  UpdateTLSInspectionConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    description:
      '<p>Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by reference in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. </p> <p>To update a TLS inspection configuration, first call <a>DescribeTLSInspectionConfiguration</a> to retrieve the current <a>TLSInspectionConfiguration</a> object, update the object as needed, and then provide the updated object to this call. </p>',
    successDescription: 'Success',
  })
  .input(UpdateTLSInspectionConfigurationRequestSchema)
  .output(UpdateTLSInspectionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
