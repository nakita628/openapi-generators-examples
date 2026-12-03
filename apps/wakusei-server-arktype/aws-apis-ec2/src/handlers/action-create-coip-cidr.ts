import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateCoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Cidr: type('string'),
      CoipPoolId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateCoipCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateCoipCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
