import { os } from '@orpc/server'
import {
  DescribeTLSInspectionConfigurationRequestSchema,
  DescribeTLSInspectionConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    description: 'Returns the data objects for the specified TLS inspection configuration.',
    successDescription: 'Success',
  })
  .input(DescribeTLSInspectionConfigurationRequestSchema)
  .output(DescribeTLSInspectionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
