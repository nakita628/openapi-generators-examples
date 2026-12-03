import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessInstance',
    description: 'Delete an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessInstanceId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'DeleteVerifiedAccessInstance'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessInstance',
    description: 'Delete an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteVerifiedAccessInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
