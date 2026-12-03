import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeProductsResponseSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          ProductArn: v.pipe(v.string(), v.regex(/.*\S.*/)),
        }),
      ),
    )
    .output(DescribeProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
