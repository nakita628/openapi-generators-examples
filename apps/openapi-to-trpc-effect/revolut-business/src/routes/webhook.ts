import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookV1Schema } from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhook: t.procedure.output(Schema.toStandardSchemaV1(WebhookV1Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhook: t.procedure.input(Schema.toStandardSchemaV1(WebhookV1Schema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhook: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
