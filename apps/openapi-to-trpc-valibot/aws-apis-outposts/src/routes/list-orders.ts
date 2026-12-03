import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOrdersOutputSchema } from '../components'

const t = initTRPC.create()

export const listOrdersRouter = t.router({
  getListOrders: t.procedure
    .input(
      v.partial(
        v.object({
          OutpostIdentifierFilter: v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
            v.minCodePoints(1),
            v.maxCodePoints(180),
          ),
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('The maximum page size.'),
          ),
        }),
      ),
    )
    .output(ListOrdersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
