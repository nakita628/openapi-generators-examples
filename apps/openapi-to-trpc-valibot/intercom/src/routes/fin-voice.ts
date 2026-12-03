import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AiCallResponseSchema, RegisterFinVoiceCallRequestSchema } from '../components'

const t = initTRPC.create()

export const finVoiceRouter = t.router({
  postFinVoiceRegister: t.procedure
    .input(RegisterFinVoiceCallRequestSchema)
    .output(AiCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceCollectId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceExternalIdExternalId: t.procedure
    .input(v.object({ external_id: v.string() }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoicePhoneNumberPhoneNumber: t.procedure
    .input(v.object({ phone_number: v.string() }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceConversationConversationId: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(v.array(AiCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
