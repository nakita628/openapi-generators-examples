import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCoipCidr',
    description: ' Deletes a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Cidr: type('string'),
      CoipPoolId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteCoipCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCoipCidr',
    description: ' Deletes a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCoipCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
