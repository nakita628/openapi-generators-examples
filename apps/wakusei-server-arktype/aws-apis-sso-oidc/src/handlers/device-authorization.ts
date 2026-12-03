import { os } from '@orpc/server'
import { type } from 'arktype'
import { StartDeviceAuthorizationResponseSchema } from '../components'

export const postDeviceAuthorization = os
  .route({
    method: 'POST',
    path: '/device_authorization',
    description:
      'Initiates device authorization by requesting a pair of verification codes from the authorization service.',
    successDescription: 'Success',
  })
  .input(
    type({
      clientId: type('string').describe(
        'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      ),
      clientSecret: type('string').describe(
        'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      ),
      startUrl: type('string').describe(
        'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
      ),
    }),
  )
  .output(StartDeviceAuthorizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
