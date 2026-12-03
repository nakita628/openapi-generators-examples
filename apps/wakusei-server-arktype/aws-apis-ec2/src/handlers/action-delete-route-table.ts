import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRouteTable',
    description:
      "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      RouteTableId: type('string'),
      Action: type("'DeleteRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRouteTable',
    description:
      "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteRouteTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
