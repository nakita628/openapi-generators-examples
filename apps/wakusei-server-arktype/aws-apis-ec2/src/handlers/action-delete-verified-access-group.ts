import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessGroup',
    description: 'Delete an Amazon Web Services Verified Access group.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessGroupId: type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteVerifiedAccessGroup'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessGroup',
    description: 'Delete an Amazon Web Services Verified Access group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteVerifiedAccessGroup'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
