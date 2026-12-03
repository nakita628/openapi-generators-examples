import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetQueueUrlRouter = t.router({
  getActionGetQueueUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueueName: Schema.String,
          QueueOwnerAWSAccountId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('GetQueueUrl'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetQueueUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetQueueUrl'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
