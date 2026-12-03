import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRejectDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=RejectDataShare',
    description: 'From a datashare consumer account, rejects the specified datashare.',
    successDescription: 'Success',
  })
  .input(
    type({
      DataShareArn: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'RejectDataShare'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=RejectDataShare',
    description: 'From a datashare consumer account, rejects the specified datashare.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RejectDataShare'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
