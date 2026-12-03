import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.int() }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceExternalIdExternalId: t.procedure
    .input(z.object({ external_id: z.string() }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoicePhoneNumberPhoneNumber: t.procedure
    .input(z.object({ phone_number: z.string() }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceConversationConversationId: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(z.array(AiCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
