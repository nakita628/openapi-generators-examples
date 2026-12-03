import { os } from '@orpc/server'
import { PutAccountConfigurationRequestSchema } from '../components'

export const postXAmzTargetCertificateManagerPutAccountConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
    description:
      '<p>Adds or modifies account-level configurations in ACM. </p> <p>The supported configuration option is <code>DaysBeforeExpiry</code>. This option specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.</p>',
    successDescription: 'Success',
  })
  .input(PutAccountConfigurationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
