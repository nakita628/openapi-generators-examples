import { os } from '@orpc/server'
import { DescribeSMBSettingsInputSchema, DescribeSMBSettingsOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeSMBSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
    description:
      'Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways.',
    successDescription: 'Success',
  })
  .input(DescribeSMBSettingsInputSchema)
  .output(DescribeSMBSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
