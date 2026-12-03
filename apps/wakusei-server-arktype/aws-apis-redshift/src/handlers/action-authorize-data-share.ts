import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAuthorizeDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeDataShare',
    description:
      'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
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
      Action: type("'AuthorizeDataShare'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeDataShare',
    description:
      'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AuthorizeDataShare'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
