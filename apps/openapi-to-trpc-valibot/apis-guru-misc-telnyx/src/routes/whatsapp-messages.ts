import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateWhatsAppMessageRequestSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const whatsappMessagesRouter = t.router({
  postWhatsappMessages: t.procedure
    .input(CreateWhatsAppMessageRequestSchema)
    .output(v.partial(v.object({ data: MessageSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappMessagesMessageId: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        status: v.optional(v.string(), 'read'),
        whatsapp_user_id: v.pipe(
          v.string(),
          v.description("The user's WhatsApp ID."),
          v.metadata({ examples: ['15125551212'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
