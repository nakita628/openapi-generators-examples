import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookPayloadSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  postWhatsappWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
