import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionStopActivityStreamRouter = t.router({
  getActionStopActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          ApplyImmediately: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('StopActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StopActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
