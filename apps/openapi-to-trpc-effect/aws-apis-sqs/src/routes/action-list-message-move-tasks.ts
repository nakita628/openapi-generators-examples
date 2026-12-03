import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListMessageMoveTasksRouter = t.router({
  getActionListMessageMoveTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceArn: Schema.String,
          MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('ListMessageMoveTasks'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMessageMoveTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ListMessageMoveTasks'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
