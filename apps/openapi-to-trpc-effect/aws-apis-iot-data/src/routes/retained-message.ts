import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRetainedMessageResponseSchema, ListRetainedMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const retainedMessageRouter = t.router({
  getRetainedMessageTopic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetRetainedMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetainedMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRetainedMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
