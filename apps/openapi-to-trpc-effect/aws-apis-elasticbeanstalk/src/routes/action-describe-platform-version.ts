import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribePlatformVersionRouter = t.router({
  getActionDescribePlatformVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PlatformArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribePlatformVersion'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlatformVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribePlatformVersion'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
