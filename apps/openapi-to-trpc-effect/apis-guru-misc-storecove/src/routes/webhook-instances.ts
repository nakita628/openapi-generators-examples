import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookInstanceSchema } from '../components'

const t = initTRPC.create()

export const webhookInstancesRouter = t.router({
  getWebhookInstances: t.procedure
    .output(Schema.toStandardSchemaV1(WebhookInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookInstancesGuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
