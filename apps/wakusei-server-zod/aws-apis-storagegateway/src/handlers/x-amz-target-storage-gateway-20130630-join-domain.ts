import { os } from '@orpc/server'
import { JoinDomainInputSchema, JoinDomainOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630JoinDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.JoinDomain',
    description:
      'Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol.',
    successDescription: 'Success',
  })
  .input(JoinDomainInputSchema)
  .output(JoinDomainOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
