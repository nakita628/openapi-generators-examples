import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookTestEntitySchema } from '../components'

const t = initTRPC.create()

export const webhookTestsRouter = t.router({
  postWebhookTests: t.procedure
    .output(Schema.toStandardSchemaV1(WebhookTestEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
