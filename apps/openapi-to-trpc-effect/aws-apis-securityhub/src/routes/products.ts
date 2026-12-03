import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProductsResponseSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          ProductArn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/.*\S.*/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
