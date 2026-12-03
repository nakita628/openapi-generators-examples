import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionSubscribeRouter = t.router({
  getActionSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          Protocol: Schema.String,
          Endpoint: Schema.optionalKey(Schema.String),
          Attributes: Schema.optionalKey(Schema.Record(Schema.String, AttributeValueSchema)),
          ReturnSubscriptionArn: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('Subscribe'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('Subscribe'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
