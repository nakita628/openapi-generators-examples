import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WhatsAppUserSchema } from '../components'

const t = initTRPC.create()

export const whatsappUsersRouter = t.router({
  getWhatsappUsersWhatsappUserId: t.procedure
    .input(v.object({ whatsapp_user_id: v.string() }))
    .output(v.partial(v.object({ data: WhatsAppUserSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappUsersWhatsappUserId: t.procedure
    .input(
      v.object({
        whatsapp_user_id: v.string(),
        webhook_url: v.pipe(
          v.string(),
          v.description('The desired URL to set for your WhatsApp webhook endpoint.'),
          v.metadata({ examples: ['https://mywebhook.com/example/endpoint'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
