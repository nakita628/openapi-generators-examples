import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteTopicRouter = t.router({
  getActionDeleteTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          Action: Schema.Literal('DeleteTopic'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteTopic'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
