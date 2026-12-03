import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListQueuesRouter = t.router({
  getActionListQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueueNamePrefix: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('ListQueues'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListQueues'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
