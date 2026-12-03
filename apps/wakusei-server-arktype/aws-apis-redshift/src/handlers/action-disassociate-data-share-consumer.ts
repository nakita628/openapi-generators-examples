import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateDataShareConsumer',
    description:
      'From a datashare consumer account, remove association for the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    type({
      DataShareArn: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'DisassociateEntireAccount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ConsumerArn?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ConsumerRegion?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DisassociateDataShareConsumer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateDataShareConsumer = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateDataShareConsumer',
    description:
      'From a datashare consumer account, remove association for the specified datashare. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisassociateDataShareConsumer'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
