import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResetImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(
    type({
      Attribute: type("'launchPermission'"),
      ImageId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ResetImageAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetImageAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
