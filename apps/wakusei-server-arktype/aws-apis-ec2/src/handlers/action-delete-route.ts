import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRoute',
    description: 'Deletes the specified route from the specified route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DestinationCidrBlock?': type('string'),
      'DestinationIpv6CidrBlock?': type('string'),
      'DestinationPrefixListId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      RouteTableId: type('string'),
      Action: type("'DeleteRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRoute',
    description: 'Deletes the specified route from the specified route table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
