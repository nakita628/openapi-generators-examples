import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookPublicKeySchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksPublicKey: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhooksJsonPublicKey: t.procedure
    .output(Schema.toStandardSchemaV1(WebhookPublicKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
