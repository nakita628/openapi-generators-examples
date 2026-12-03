import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAcceptReservedNodeExchange = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptReservedNodeExchange',
    description:
      'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ReservedNodeId: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      TargetReservedNodeOfferingId: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'AcceptReservedNodeExchange'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptReservedNodeExchange = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptReservedNodeExchange',
    description:
      'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AcceptReservedNodeExchange'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
