import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const webhookVerificationKeyRouter = t.router({
  postWebhookVerificationKeyGet: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookVerificationKeyGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookVerificationKeyGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
