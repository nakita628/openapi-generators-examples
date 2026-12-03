import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUsageLimit',
    description: 'Deletes a usage limit from a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      UsageLimitId: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteUsageLimit'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUsageLimit = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUsageLimit',
    description: 'Deletes a usage limit from a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteUsageLimit'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
