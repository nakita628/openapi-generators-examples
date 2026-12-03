import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateQueueRouter = t.router({
  getActionCreateQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QueueName: Schema.String,
          Attribute: Schema.optionalKey(Schema.Record(Schema.String, StringSchema)),
          Tag: Schema.optionalKey(Schema.Record(Schema.String, TagValueSchema)),
          Action: Schema.Literal('CreateQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateQueue'),
          Version: Schema.Literal('2012-11-05'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
