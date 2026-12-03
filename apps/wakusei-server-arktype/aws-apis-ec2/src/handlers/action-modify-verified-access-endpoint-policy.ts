import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVerifiedAccessEndpointPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessEndpointPolicy',
    description: 'Modifies the specified Verified Access endpoint policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessEndpointId: type('string'),
      PolicyEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PolicyDocument?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVerifiedAccessEndpointPolicy'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessEndpointPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessEndpointPolicy',
    description: 'Modifies the specified Verified Access endpoint policy.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ModifyVerifiedAccessEndpointPolicy'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
