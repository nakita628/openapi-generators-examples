import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessGroupId: type('string'),
      PolicyEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PolicyDocument?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVerifiedAccessGroupPolicy'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVerifiedAccessGroupPolicy'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
