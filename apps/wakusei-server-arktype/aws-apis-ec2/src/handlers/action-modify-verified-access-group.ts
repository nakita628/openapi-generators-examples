import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessGroupId: type('string'),
      'VerifiedAccessInstanceId?': type('string'),
      'Description?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVerifiedAccessGroup'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVerifiedAccessGroup'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
