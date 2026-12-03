import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessTrustProvider',
    description: 'Delete an Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessTrustProviderId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'DeleteVerifiedAccessTrustProvider'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessTrustProvider',
    description: 'Delete an Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DeleteVerifiedAccessTrustProvider'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
