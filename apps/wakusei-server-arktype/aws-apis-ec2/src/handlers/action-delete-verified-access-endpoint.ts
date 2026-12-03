import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessEndpoint',
    description: 'Delete an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessEndpointId: type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteVerifiedAccessEndpoint'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessEndpoint',
    description: 'Delete an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteVerifiedAccessEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
