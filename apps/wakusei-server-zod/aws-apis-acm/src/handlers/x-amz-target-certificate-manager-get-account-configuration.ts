import { os } from '@orpc/server'
import { GetAccountConfigurationResponseSchema } from '../components'

export const postXAmzTargetCertificateManagerGetAccountConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.GetAccountConfiguration',
    description:
      'Returns the account configuration options associated with an Amazon Web Services account.',
    successDescription: 'Success',
  })
  .output(GetAccountConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
