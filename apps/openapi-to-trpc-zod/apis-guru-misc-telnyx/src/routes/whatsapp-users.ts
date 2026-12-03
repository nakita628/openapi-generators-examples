import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WhatsAppUserSchema } from '../components'

const t = initTRPC.create()

export const whatsappUsersRouter = t.router({
  getWhatsappUsersWhatsappUserId: t.procedure
    .input(z.object({ whatsapp_user_id: z.string() }))
    .output(z.object({ data: WhatsAppUserSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappUsersWhatsappUserId: t.procedure
    .input(
      z.object({
        whatsapp_user_id: z.string(),
        webhook_url: z
          .string()
          .meta({
            description: 'The desired URL to set for your WhatsApp webhook endpoint.',
            examples: ['https://mywebhook.com/example/endpoint'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
