import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionStartMessageMoveTaskRouter = t.router({
  getActionStartMessageMoveTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceArn: Schema.String,
          DestinationArn: Schema.optionalKey(Schema.String),
          MaxNumberOfMessagesPerSecond: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('StartMessageMoveTask'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMessageMoveTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartMessageMoveTask'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
