import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisableFastLaunchRouter = t.router({
  getActionDisableFastLaunch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ImageId: Schema.String,
          Force: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DisableFastLaunch'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastLaunch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisableFastLaunch'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
