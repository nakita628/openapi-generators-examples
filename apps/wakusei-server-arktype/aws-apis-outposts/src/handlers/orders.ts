import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancelOrderOutputSchema,
  CreateOrderOutputSchema,
  GetOrderOutputSchema,
  LineItemRequestSchema,
} from '../components'

export const postOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/orders/{OrderId}/cancel',
    description: 'Cancels the specified order for an Outpost.',
    successDescription: 'Success',
  })
  .input(
    type({
      OrderId: type('string')
        .and(/oo-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    }),
  )
  .output(CancelOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    description: 'Creates an order for an Outpost.',
    successDescription: 'Success',
  })
  .input(
    type({
      OutpostIdentifier: type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
        .describe(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
      LineItems: type(type(LineItemRequestSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe('The line items that make up the order.'),
      PaymentOption: type("'ALL_UPFRONT' | 'NO_UPFRONT' | 'PARTIAL_UPFRONT'").describe(
        'The payment option.',
      ),
      'PaymentTerm?': type("'THREE_YEARS' | 'ONE_YEAR'").describe('The payment terms.'),
    }),
  )
  .output(CreateOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/orders/{OrderId}',
    description: 'Gets information about the specified order.',
    successDescription: 'Success',
  })
  .input(
    type({
      OrderId: type('string')
        .and(/oo-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    }),
  )
  .output(GetOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
