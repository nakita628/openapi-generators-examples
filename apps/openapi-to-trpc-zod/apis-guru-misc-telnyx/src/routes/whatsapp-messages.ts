import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateWhatsAppMessageRequestSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const whatsappMessagesRouter = t.router({
  postWhatsappMessages: t.procedure
    .input(CreateWhatsAppMessageRequestSchema)
    .output(z.object({ data: MessageSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappMessagesMessageId: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        status: z.string().default('read'),
        whatsapp_user_id: z
          .string()
          .meta({ description: "The user's WhatsApp ID.", examples: ['15125551212'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
