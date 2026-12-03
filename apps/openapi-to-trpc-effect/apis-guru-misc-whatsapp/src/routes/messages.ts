import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MessageResponseSchema, SendMessageRequestBodySchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(Schema.toStandardSchemaV1(SendMessageRequestBodySchema))
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMessagesMessageID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MessageID: Schema.String,
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('read'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
