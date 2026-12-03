import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttributeValueSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTopicRouter = t.router({
  getActionCreateTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
          Attributes: Schema.optionalKey(Schema.Record(Schema.String, AttributeValueSchema)),
          Tags: Schema.optionalKey(Schema.Array(TagSchema)),
          DataProtectionPolicy: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CreateTopic'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateTopic'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
