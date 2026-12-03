import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateNetworkInterfacePermission = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInterfacePermission',
    description:
      '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInterfaceId: type('string'),
      'AwsAccountId?': type('string'),
      'AwsService?': type('string'),
      Permission: type("'INSTANCE-ATTACH' | 'EIP-ASSOCIATE'"),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateNetworkInterfacePermission'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkInterfacePermission = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkInterfacePermission',
    description:
      '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'CreateNetworkInterfacePermission'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
