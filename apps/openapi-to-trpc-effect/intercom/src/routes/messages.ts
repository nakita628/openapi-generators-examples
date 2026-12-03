import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateMessageRequestSchema,
  MessageSchema,
  WhatsappMessageStatusListSchema,
  WhatsappMessageStatusSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesWhatsappStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WhatsappMessageStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleset_id: Schema.String,
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsappMessageStatusListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
