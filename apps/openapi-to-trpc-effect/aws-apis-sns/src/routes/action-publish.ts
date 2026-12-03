import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MessageAttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionPublishRouter = t.router({
  getActionPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.optionalKey(Schema.String),
          TargetArn: Schema.optionalKey(Schema.String),
          PhoneNumber: Schema.optionalKey(Schema.String),
          Message: Schema.String,
          Subject: Schema.optionalKey(Schema.String),
          MessageStructure: Schema.optionalKey(Schema.String),
          MessageAttributes: Schema.optionalKey(
            Schema.Record(Schema.String, MessageAttributeValueSchema),
          ),
          MessageDeduplicationId: Schema.optionalKey(Schema.String),
          MessageGroupId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('Publish'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('Publish'), Version: Schema.Literal('2010-03-31') }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
