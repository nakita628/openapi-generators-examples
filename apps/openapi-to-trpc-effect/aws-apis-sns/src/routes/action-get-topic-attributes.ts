import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetTopicAttributesRouter = t.router({
  getActionGetTopicAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          Action: Schema.Literal('GetTopicAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTopicAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetTopicAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
