import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessInstanceId: type('string'),
      'Description?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'ModifyVerifiedAccessInstance'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVerifiedAccessInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
