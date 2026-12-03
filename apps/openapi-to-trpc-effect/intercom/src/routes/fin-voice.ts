import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AiCallResponseSchema, RegisterFinVoiceCallRequestSchema } from '../components'

const t = initTRPC.create()

export const finVoiceRouter = t.router({
  postFinVoiceRegister: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterFinVoiceCallRequestSchema))
    .output(Schema.toStandardSchemaV1(AiCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceCollectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AiCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceExternalIdExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AiCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoicePhoneNumberPhoneNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number: Schema.String })))
    .output(Schema.toStandardSchemaV1(AiCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceConversationConversationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AiCallResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
