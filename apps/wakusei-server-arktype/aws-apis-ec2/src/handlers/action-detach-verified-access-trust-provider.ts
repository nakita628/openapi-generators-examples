import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDetachVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DetachVerifiedAccessTrustProvider',
    description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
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
      Action: type("'DetachVerifiedAccessTrustProvider'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=DetachVerifiedAccessTrustProvider',
    description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DetachVerifiedAccessTrustProvider'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
