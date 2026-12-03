import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAttachVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AttachVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessInstanceId: type('string'),
      VerifiedAccessTrustProviderId: type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AttachVerifiedAccessTrustProvider'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=AttachVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'AttachVerifiedAccessTrustProvider'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
