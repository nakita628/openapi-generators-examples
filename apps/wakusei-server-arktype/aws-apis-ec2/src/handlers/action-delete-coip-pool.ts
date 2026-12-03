import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCoipPool = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCoipPool',
    description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(
    type({
      CoipPoolId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteCoipPool'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCoipPool = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCoipPool',
    description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCoipPool'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
