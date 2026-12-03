import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeauthorizeDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=DeauthorizeDataShare',
    description:
      'From a datashare producer account, removes authorization from the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    type({
      DataShareArn: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      ConsumerIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeauthorizeDataShare'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeauthorizeDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=DeauthorizeDataShare',
    description:
      'From a datashare producer account, removes authorization from the specified datashare. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeauthorizeDataShare'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
