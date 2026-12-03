import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeProductsResponseSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        ProductArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
      }),
    )
    .output(DescribeProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
