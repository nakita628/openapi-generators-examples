import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListOrdersOutputSchema } from '../components'

export const getListOrders = os
  .route({
    method: 'GET',
    path: '/list-orders',
    description: 'Lists the Outpost orders for your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OutpostIdentifierFilter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      ),
    }),
  )
  .output(ListOrdersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
