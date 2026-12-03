import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListOrdersOutputSchema } from '../components'

export const getListOrders = os
  .route({
    method: 'GET',
    path: '/list-orders',
    description: 'Lists the Outpost orders for your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'OutpostIdentifierFilter?': type('string')
        .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      'NextToken?': type('string')
        .and(/^(\d+)##(\S+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token.'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum page size.'),
    }),
  )
  .output(ListOrdersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
