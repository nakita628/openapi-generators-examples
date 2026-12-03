import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeletePlatformVersionRouter = t.router({
  getActionDeletePlatformVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PlatformArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeletePlatformVersion'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlatformVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeletePlatformVersion'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
