import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAssociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateDataShareConsumer',
    description:
      'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
    successDescription: 'Success',
  })
  .input(
    type({
      DataShareArn: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'AssociateEntireAccount?': type(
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
      Action: type("'AssociateDataShareConsumer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateDataShareConsumer = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateDataShareConsumer',
    description:
      'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AssociateDataShareConsumer'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
